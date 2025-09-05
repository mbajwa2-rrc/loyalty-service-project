import app from "./app";
import { createServer } from "http";

const PORT: string | number = process.env.PORT || 3000;

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default server;
