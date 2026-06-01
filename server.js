const express = require('express');

const app = express();

app.use(express.json());

const keys = {
    "TEST123": {
        hwid: "",
        expiry: "2026-12-31"
    }
};

app.post('/login', (req, res) => {

    const { license_key, hwid } = req.body;

    if (!keys[license_key]) {

        return res.json({
            status: "failed",
            message: "Invalid key"
        });

    }

    if (
        keys[license_key].hwid !== "" &&
        keys[license_key].hwid !== hwid
    ) {

        return res.json({
            status: "failed",
            message: "HWID mismatch"
        });

    }

    if (keys[license_key].hwid === "") {
        keys[license_key].hwid = hwid;
    }

    return res.json({
        status: "success",
        expiry: keys[license_key].expiry
    });

});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log("Server running");
});
