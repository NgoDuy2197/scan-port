const net = require("net");
const fs = require("fs");
const path = require("path");

/**
 * Well-known ports (0–1023)
 * Registered ports (1024–49151)
 * Dynamic / Ephemeral ports (49152–65535)
 */

const ip = "";
const maxPort = 49151;
const timeout = 300;        // Timeout ngắn để không treo
const concurrency = 1;     // 20 là mức an toàn trên Windows

let current = 3388;
let active = 0;
let scanned = 0;

const logFile = path.join(__dirname, "open_ports.txt");
fs.writeFileSync(logFile, "Open ports:\n");

// ---- chạy tiếp ----
function scanNext() {
    while (active < concurrency && current <= maxPort) {
        scanPort(current++);
    }
}

// ---- scan một port ----
function scanPort(port) {
    active++;

    const socket = new net.Socket();
    let finished = false;

    const done = (isOpen = false) => {
        if (finished) return;
        finished = true;

        socket.destroy();
        active--;
        scanned++;

        if (isOpen) {
            fs.appendFileSync(logFile, `Port ${port} is open\n`);
        }

        // Log tiến độ
        const percent = ((scanned / maxPort) * 100).toFixed(2);
        console.log(`Scanned ${scanned}/${maxPort} (${percent}%)`);

        scanNext();
    };

    socket.setTimeout(timeout);

    socket.on("connect", () => done(true));
    socket.on("timeout", () => done(false));
    socket.on("error", () => done(false));
    socket.on("close", () => done(false));

    try {
        socket.connect(port, ip);
    } catch (e) {
        done(false);
    }
}

console.log(`🔍 Bắt đầu scan ${ip}. Kết quả ghi ở: ${logFile}`);
scanNext();
