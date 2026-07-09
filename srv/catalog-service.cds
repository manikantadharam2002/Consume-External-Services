using { Northwind as external } from './external/Northwind';

service CatalogService {

    entity Products
        as projection on external.Products;

    entity Categories
        as projection on external.Categories;

    function TopProducts() returns array of Products;

    function ProductSearch(search : String) returns array of Products;

    action CreateProduct(
        ProductName : String,
        UnitPrice   : Decimal(9,2)
    );

    action UpdateProduct(
        ProductID   : Integer,
        ProductName : String
    );

    action DeleteProduct(
        ProductID : Integer
    );
}