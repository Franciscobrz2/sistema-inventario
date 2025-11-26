import express from "express";
import cors from "cors";
import userRoutes from "./src/routes/user.routes.js";
import clientRoutes from "./src/routes/client.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import movement_reasonRoutes from "./src/routes/movement_reason.routes.js";
import inventory_movementRoutes from "./src/routes/inventory_movement.routes.js";
import productRoutes from "./src/routes/product.routes.js";
import sale_detailRoutes from "./src/routes/sale_detail.routes.js";
import saleRoutes from "./src/routes/sale.routes.js";
import supplierRoutes from "./src/routes/supplier.routes.js";

const port = 3000;
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes)
app.use("/api/clients", clientRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/reasons", movement_reasonRoutes)
app.use("/api/movements", inventory_movementRoutes)
app.use("/api/products", productRoutes)
app.use("/api/details", sale_detailRoutes)
app.use("/api/sales", saleRoutes)
app.use("/api/suppliers", supplierRoutes)

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `404 Not Found. Recurso (${req.method} ${req.hostname}${req.path})no encontrado.`
    })
})

app.listen(port, () => {
    console.log(`Puerto  ${port} funcionando correctamente.`)
})

export default app;