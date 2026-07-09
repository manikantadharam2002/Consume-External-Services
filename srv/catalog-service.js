const cds = require("@sap/cds");

module.exports = cds.service.impl(async function () {

    const northwind = await cds.connect.to("Northwind");

    const { Products, Categories } = northwind.entities;

    // READ Products
    this.on("READ", "Products", req => northwind.run(req.query));

    // READ Categories
    this.on("READ", "Categories", req => northwind.run(req.query));

    // Top Products
    this.on("TopProducts", async () => {
        return northwind.run(
            SELECT.from(Products).limit(5)
        );
    });

    // Product Search
    this.on("ProductSearch", async (req) => {
        return northwind.run(
            SELECT.from(Products)
                .where({
                    ProductName: {
                        like: `%${req.data.search}%`
                    }
                })
        );
    });

    // CREATE
    this.on("CreateProduct", async (req) => {

        const data = {
            ProductName: req.data.ProductName,
            UnitPrice: req.data.UnitPrice
        };

        return await northwind.run(
            INSERT.into(Products).entries(data)
        );
    });

    // UPDATE
    this.on("UpdateProduct", async (req) => {

        return await northwind.run(
            UPDATE(Products)
                .set({
                    ProductName: req.data.ProductName
                })
                .where({
                    ProductID: req.data.ProductID
                })
        );
    });

    // DELETE
    this.on("DeleteProduct", async (req) => {

        return await northwind.run(
            DELETE.from(Products)
                .where({
                    ProductID: req.data.ProductID
                })
        );
    });

});