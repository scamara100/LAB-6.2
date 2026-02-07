import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator.js";


const promise = fetchProductCatalog()


promise
    .then((product) => {
        console.log("Fetched Products:", product);
        return fetchProductReviews(); // returns a promise object
    })
    .then((reviews) => {
        console.log("Fetched Reviews:", reviews);
        return fetchSalesReport(); // returns a promise object
    })
    .then((sales) => {
        console.log("Fetched Sales:", sales);
    })
    .catch((e) => {
        if (e instanceof DataError) {
            console.error("dataError", e);
        } else if (e instanceof NetworkError) {
            console.error("NetworkError", e);
        } else {
            console.error(e)
        }
    })
    .finally(() => {
        console.log("API Calls Completed");
    });
