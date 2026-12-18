"""Deploy 6 Thọ Coffee static export (`out/`) to DNCloud CP-2 (`/public_html/6thocoffee`).

Reads credentials from `D:\\Websites\\xuanloi.me\\scripts\\deploy-config.json` (never stores secrets in repo).
"""
import ftplib
import io
import json
import os
import sys
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "out"
CONFIG_PATH = Path(r"D:\Websites\xuanloi.me\scripts\deploy-config.json")
REMOTE_DIR = "/public_html/6thocoffee"
CPANEL_DIR = "/home/ktixknjc/public_html/6thocoffee"
ZIP_NAME = "_deploy_6thocoffee.zip"


def build_zip_bytes(out_dir: Path) -> tuple[bytes, int]:
    buf = io.BytesIO()
    count = 0
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for p in sorted(out_dir.rglob("*")):
            if p.is_file():
                arcname = p.relative_to(out_dir).as_posix()
                zf.write(p, arcname)
                count += 1
    return buf.getvalue(), count


def upload_zip(cfg: dict, zip_bytes: bytes) -> None:
    ftp = ftplib.FTP()
    ftp.connect(cfg["ftp_host"], 21, timeout=30)
    ftp.login(cfg["ftp_user"], cfg["ftp_pass"])
    ftp.set_pasv(True)
    try:
        ftp.cwd(REMOTE_DIR)
    except ftplib.error_perm:
        ftp.mkd(REMOTE_DIR)
        ftp.cwd(REMOTE_DIR)
    print(f"FTP uploading {len(zip_bytes) / 1024 / 1024:.2f} MB to {REMOTE_DIR}/{ZIP_NAME} ...")
    ftp.storbinary(f"STOR {ZIP_NAME}", io.BytesIO(zip_bytes))
    ftp.quit()
    print("FTP upload OK.")


def cpanel_extract_and_cleanup(cfg: dict) -> None:
    base = f"https://{cfg['host']}:{cfg.get('port', 2083)}/json-api/cpanel"
    headers = {"Authorization": f"cpanel {cfg['username']}:{cfg['api_token']}"}

    # 1. Extract zip into target directory (overwrites existing files cleanly)
    params = urllib.parse.urlencode({
        "cpanel_jsonapi_user": cfg["username"],
        "cpanel_jsonapi_apiversion": "2",
        "cpanel_jsonapi_module": "Fileman",
        "cpanel_jsonapi_func": "fileop",
        "op": "extract",
        "sourcefiles": f"{CPANEL_DIR}/{ZIP_NAME}",
        "destfiles": CPANEL_DIR,
        "doubledecode": "0",
    })
    req = urllib.request.Request(f"{base}?{params}", headers=headers)
    with urllib.request.urlopen(req, timeout=60) as resp:
        res = json.loads(resp.read().decode("utf-8"))
    err = res.get("cpanelresult", {}).get("error")
    if err:
        raise RuntimeError(f"cPanel extract failed: {err}")
    print("cPanel extract OK.")

    # 2. Remove temporary zip file
    del_params = urllib.parse.urlencode({
        "cpanel_jsonapi_user": cfg["username"],
        "cpanel_jsonapi_apiversion": "2",
        "cpanel_jsonapi_module": "Fileman",
        "cpanel_jsonapi_func": "fileop",
        "op": "unlink",
        "sourcefiles": f"{CPANEL_DIR}/{ZIP_NAME}",
        "doubledecode": "0",
    })
    req2 = urllib.request.Request(f"{base}?{del_params}", headers=headers)
    with urllib.request.urlopen(req2, timeout=30) as resp:
        json.loads(resp.read().decode("utf-8"))
    print("Temporary zip removed.")


def verify_origin(cfg: dict) -> None:
    origin = f"http://{cfg['ftp_host']}/"
    for path in ["/", "/robots.txt", "/sitemap.xml", "/images/logo.png"]:
        url = f"http://{cfg['ftp_host']}{path}"
        req = urllib.request.Request(
            url,
            headers={
                "Host": "6thocoffee.com",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
            },
        )
        with urllib.request.urlopen(req, timeout=15) as resp:
            body = resp.read()
            ctype = resp.headers.get("Content-Type", "")
            print(f"VERIFY Host=6thocoffee.com {path} => HTTP {resp.status} | {len(body)} bytes | {ctype}")
            if path == "/" and "6 Thọ Coffee".encode("utf-8") not in body:
                raise RuntimeError("Homepage body did not contain expected '6 Thọ Coffee' content!")


def main() -> int:
    if not OUT_DIR.is_dir():
        print(f"ERROR: {OUT_DIR} not found. Run `npm run build` first.", file=sys.stderr)
        return 1
    if not CONFIG_PATH.is_file():
        print(f"ERROR: Deploy config not found at {CONFIG_PATH}", file=sys.stderr)
        return 1

    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    zip_bytes, count = build_zip_bytes(OUT_DIR)
    print(f"Packed {count} files ({len(zip_bytes) / 1024 / 1024:.2f} MB) from {OUT_DIR}")

    upload_zip(cfg, zip_bytes)
    cpanel_extract_and_cleanup(cfg)
    verify_origin(cfg)
    print("\nDEPLOY COMPLETE — Origin 103.116.38.9 is ready to serve 6thocoffee.com!")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
