const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

const FASTAPI_URL = "http://backend:8000";

const FormData = require("form-data");
const stream = require("stream");

const multer =
    require("multer");

const upload =
    multer();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {

    try {

        const response =
            await axios.post(
                `${FASTAPI_URL}/chat`,
                req.body
            );

        res.json(response.data);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const formData = new FormData();

    const bufferStream = new stream.PassThrough();
    bufferStream.end(req.file.buffer);

    formData.append(
      "file",
      bufferStream,
      {
        filename: req.file.originalname,
        contentType: req.file.mimetype
      }
    );

    const response = await axios.post(
      `${FASTAPI_URL}/upload`,
      formData,
      {
        headers: {
          ...formData.getHeaders()
        },
        maxBodyLength: Infinity
      }
    );
    console.log(response.data + "Rosan");
    res.json(response.data);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

app.get("/documents", async (req, res) => {

    try {

        const response =
            await axios.get(
                `${FASTAPI_URL}/documents`
            );

        res.json(response.data);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.post(
    "/clear-memory",
    async (req, res) => {

        try {

            const response =
                await axios.post(
                    `${FASTAPI_URL}/clear-memory`
                );

            res.json(response.data);

        } catch (err) {

            res.status(500).json({
                error: err.message
            });

        }

    }
);


app.listen(5000, () => {
    console.log(
        "Gateway running on port 5000"
    );
});