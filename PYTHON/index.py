import socket
import time
import os
from datetime import datetime

# CONFIG                      <-------------------- REMEMBER TO CHANGE THIS
ip = ""
start_port = 0
end_port = 49151
timeout = 0.5  # giây

log_file = "./PYTHON/result/open_ports.txt"

os.makedirs("./PYTHON/result", exist_ok=True)
with open(log_file, "w", encoding="utf-8") as f:
    now = datetime.now()
    formatted = now.strftime("%Y-%m-%d %H:%M:%S")
    f.write(f"Open ports:\n{formatted}\n--------\n")

total = end_port - start_port + 1
scanned = 0

print(f"🔍 Bắt đầu scan {ip}, ghi kết quả vào {log_file}")

for port in range(start_port, end_port + 1):
    scanned += 1
    percent = (scanned / total) * 100

    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(timeout)

    try:
        result = sock.connect_ex((ip, port))
        if result == 0:
            print(f"✅ Port {port} is open")
            with open(log_file, "a", encoding="utf-8") as f:
                f.write(f"Port {port} is open\n")

    except Exception as e:
        pass

    sock.close()

    print(f"Scanned {scanned}/{total} ({percent:.2f}%)")

print("🎉 Done!")
