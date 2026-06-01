const WebSocket = require('ws');

const PORT = process.env.PORT || 10000;

const wss = new WebSocket.Server({ port: PORT });

const keys = {
    "TEST123": {
        hwid: "",
        expiry: "2026-12-31"
    }
};

wss.on('connection', function(ws) {

    console.log("Client connected");

    ws.on('message', function(message) {

        try {

            let data = JSON.parse(message);

            let key = data.license_key;
            let hwid = data.hwid;

            if (!keys[key]) {

                ws.send(JSON.stringify({
                    status:"failed",
                    message:"Invalid key"
                }));

                return;
            }

            if (
                keys[key].hwid !== "" &&
                keys[key].hwid !== hwid
            ) {

                ws.send(JSON.stringify({
                    status:"failed",
                    message:"HWID mismatch"
                }));

                return;
            }

            if (keys[key].hwid === "") {
                keys[key].hwid = hwid;
            }

            ws.send(JSON.stringify({
                status:"success",
                expiry: keys[key].expiry
            }));

        } catch(e) {

            ws.send(JSON.stringify({
                status:"failed",
                message:"Server error"
            }));

        }

    });

});

console.log("Server running");