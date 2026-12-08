import React from "react";
import { Box, Container } from "@mui/material";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePopularDishes } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR */
const popularDishesRetriever = createSelector(
  retrievePopularDishes,
  (popularDishes) => ({ popularDishes }),
);

export default function PopularDishes() {
  const { popularDishes } = useSelector(popularDishesRetriever);
  const history = useHistory();

  return (
    <section className={"section popular-dishes-frame"}>
      <Container>
        <div className={"section-head"}>
          <h2 className={"section-title"}>Best sellers</h2>
        </div>

        <div className={"product-grid"}>
          {popularDishes.length !== 0 ? (
            popularDishes.map((product: Product) => (
              <div
                key={product._id}
                className={"tile"}
                onClick={() => history.push(`/products/${product._id}`)}
              >
                <div className={"tile-img"}>
                  <img
                    src={`${serverApi}/${product.productImages[0]}`}
                    alt={product.productName}
                  />
                  <span className={"tile-tag"}>
                    {product.productViews} views
                  </span>
                </div>
                <div className={"tile-name"}>{product.productName}</div>
                <div className={"tile-brand"}>{product.productBrand}</div>
                <div className={"tile-price"}>{product.productPrice} $</div>
              </div>
            ))
          ) : (
            <Box className="no-data">Nothing here yet.</Box>
          )}
        </div>
      </Container>
    </section>
  );
}
