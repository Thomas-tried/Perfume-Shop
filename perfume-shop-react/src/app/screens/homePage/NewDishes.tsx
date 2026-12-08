import React from "react";
import { Box, Container } from "@mui/material";
import { NavLink, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveNewDishes } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR */
const newDishesRetriever = createSelector(retrieveNewDishes, (newDishes) => ({
  newDishes,
}));

export default function NewDishes() {
  const { newDishes } = useSelector(newDishesRetriever);
  const history = useHistory();

  return (
    <section className={"section new-products-frame"}>
      <Container>
        <div className={"section-head"}>
          <h2 className={"section-title"}>Recently added</h2>
          <NavLink to="/products" className={"section-link"}>
            View all
          </NavLink>
        </div>

        <div className={"product-grid"}>
          {newDishes.length !== 0 ? (
            newDishes.map((product: Product) => (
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
                  <span className={"tile-tag"}>{product.productVolume} ml</span>
                </div>
                <div className={"tile-name"}>{product.productName}</div>
                <div className={"tile-brand"}>{product.productBrand}</div>
                <div className={"tile-price"}>{product.productPrice} $</div>
              </div>
            ))
          ) : (
            <Box className="no-data">No perfumes yet.</Box>
          )}
        </div>
      </Container>
    </section>
  );
}
