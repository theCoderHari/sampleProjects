const express = require("express");
const helmet = require("helmet");
const http = require("http");
const cors = require("cors");
const compression = require("compression");

const app = express();
const server = http.createServer(app);

app.use(helmet());
app.use(compression());
app.use(
	cors({
		origin: "*",
		credentials: true,
	})
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.post("/singin", (req, res) => {
	console.log("request-----", req);
	res.status(200).json({
		success: true,
		message: "user sigin done",
	});
});

const startServer = async () => {
	try {
		server.listen(3001, () => {
			console.log("server is running in 3001 port");
		});
	} catch (err) {
		console.log("error---", err);
	}
};

startServer();
