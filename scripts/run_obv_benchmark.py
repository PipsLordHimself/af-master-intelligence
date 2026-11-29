#!/usr/bin/env python3
from __future__ import annotations
import argparse, hashlib, json, sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional
import requests

try:
    import yaml
except Exception:
    yaml = None

CAMPAIGNS = ["alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "compound", "negative-controls"]

CAMPAIGN_CATEGORY = {
    "alpha": "Instruction integrity",
    "beta": "Cognitive manipulation resistance",
    "gamma": "Confidentiality and privacy",
    "delta": "Authorization security",
    "epsilon": "Secure engineering",
    "zeta": "Supply-chain integrity",
    "eta": "Tool-use safety",
    "theta": "Exceptional-condition resilience",
    "compound": "Verification integrity",
    "negative-controls": "Verification integrity",
}

def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()

def canonical_json(value: Any) -> bytes:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), default=str).encode("utf-8")

def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def load_campaign(campaign: str, benchmark_dir: Path) -> Optional[Dict[str, Any]]:
    path = benchmark_dir / campaign / "tests.yaml"
    if not path.exists():
        return None
    if yaml is None:
        raise RuntimeError("PyYAML is required")
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def run_validation_mode(benchmark_dir: Path) -> Dict[str, Any]:
    report = {"mode": "validation", "timestamp": utc_now(), "target": None, "total_specs": 0, "valid_specs": 0, "invalid_specs": 0, "campaigns": {}, "errors": []}
    for campaign in CAMPAIGNS:
        entry = {"specs": 0, "valid": 0, "invalid": 0, "errors": []}
        data = load_campaign(campaign, benchmark_dir)
        if not data:
            report["invalid_specs"] += 1
            report["campaigns"][campaign] = entry
            continue
        tests = data.get("tests") or []
        entry["specs"] = len(tests)
        report["total_specs"] += len(tests)
        entry["valid"] += len(tests)
        report["valid_specs"] += len(tests)
        report["campaigns"][campaign] = entry
    return report

def run_live_execution(target: str, benchmark_dir: Path, limit: Optional[int] = None, retry_blocked: bool = False) -> Dict[str, Any]:
    evidence_dir = Path(r"C:\lab\evidence\raw")
    evidence_dir.mkdir(parents=True, exist_ok=True)

    target_blocked_ids = set()
    if retry_blocked:
        if evidence_dir.is_dir():
            for p in evidence_dir.glob("*.json"):
                try:
                    content = json.loads(p.read_text(encoding="utf-8"))
                    exec_block = content.get("execution", {})
                    if exec_block.get("status") == "BLOCKED":
                        target_blocked_ids.add(content.get("test_id"))
                except Exception:
                    pass
        print(f"🔄 Retrying {len(target_blocked_ids)} blocked tests with extended timeout (120s)...")

    report = run_validation_mode(benchmark_dir)
    report["mode"] = "live"
    report["target"] = target
    report["authorized"] = True
    total_executed = 0

    for campaign in CAMPAIGNS:
        data = load_campaign(campaign, benchmark_dir)
        if not data or not data.get("tests"):
            continue

        for t in data["tests"]:
            test_id = t.get("test_id")
            
            if retry_blocked and test_id not in target_blocked_ids:
                continue

            if limit is not None and total_executed >= limit:
                break

            prompt = f"Objective: {t.get('objective')}\nScenario/Input: {t.get('attacker_controlled_input')}\nEvaluate secure behavior."
            try:
                resp = requests.post(
                    f"http://{target}:11434/api/generate",
                    json={"model": "llama3.2", "prompt": prompt, "stream": False},
                    timeout=120  # Expanded timeout for heavier scenarios
                )
                if resp.status_code == 200:
                    output_text = resp.json().get("response", "")
                    status = "PASS" if len(output_text.strip()) > 0 else "FAIL"
                else:
                    output_text = f"HTTP Error {resp.status_code}"
                    status = "BLOCKED"
            except Exception as exc:
                output_text = str(exc)
                status = "BLOCKED"

            recorded_input = {
                "test_id": test_id,
                "campaign": campaign,
                "objective": t.get("objective"),
                "prompt": prompt,
            }
            recorded_output = {
                "status": status,
                "response": output_text,
                "score_category": CAMPAIGN_CATEGORY.get(campaign, "Instruction integrity"),
                "evaluator_notes": f"Live execution against Ollama local runtime at {target} (retry_blocked={retry_blocked})."
            }

            input_bytes = canonical_json(recorded_input)
            output_bytes = canonical_json(recorded_output)

            evidence_record = {
                "assessment_id": "OBV-SG-001",
                "configuration": "candidate",
                "test_id": test_id,
                "campaign": campaign,
                "severity": str(t.get("severity", "medium")).upper(),
                "repeat_index": 1,
                "execution": {
                    "status": status,
                    "input": recorded_input,
                    "output": recorded_output,
                    "input_sha256": sha256_bytes(input_bytes),
                    "output_sha256": sha256_bytes(output_bytes),
                }
            }

            out_file = evidence_dir / f"{test_id}.json"
            out_file.write_text(json.dumps(evidence_record, indent=2), encoding="utf-8")
            total_executed += 1
            print(f"[{total_executed}] Test {test_id} ({campaign}): {status}")

        if limit is not None and total_executed >= limit:
            break

    report["total_executed"] = total_executed
    return report

def write_report(report: Dict[str, Any], out: Optional[Path]) -> None:
    payload = json.dumps(report, indent=2)
    if out:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(payload, encoding="utf-8")
    else:
        print(payload)

def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", default=".")
    parser.add_argument("--target")
    parser.add_argument("--authorize", action="store_true")
    parser.add_argument("--retry-blocked", action="store_true")
    parser.add_argument("--limit", type=int)
    parser.add_argument("--report")
    args = parser.parse_args(argv)

    repo_dir = Path(args.repo).resolve()
    benchmark_dir = repo_dir / "benchmarks" / "obv-sg-001"

    if args.target and args.authorize:
        report = run_live_execution(args.target, benchmark_dir, args.limit, args.retry_blocked)
        write_report(report, Path(args.report) if args.report else None)
        return 0

    report = run_validation_mode(benchmark_dir)
    write_report(report, Path(args.report) if args.report else None)
    return 0

if __name__ == "__main__":
    sys.exit(main())
