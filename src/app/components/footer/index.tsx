import React from "react";
import { Box, Container } from "@mui/material";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";

/** SHOP DETAILS: replace the [BRACKETS] with the real ones **/
const SHOP = {
  address: "Paris, France",
  street:
    "[초원그린타운아파트 21-3, 덕지리음봉면, 아산시, 충청남도31416 대한민국]",
  phone: "[010 8260 2006]",
  email: "[jabbtemurbek@gmail.com]",
};

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <footer className={"site-footer"}>
      <Container>
        <div className={"footer-grid"}>
          <div>
            <div className={"footer-brand"}>Perfume Shop</div>
            <Box className={"foot-desc-txt"}>
              A small, considered collection of perfumes. Delivery is always
              free.
            </Box>
          </div>

          <div>
            <Box className={"foot-category-title"}>Explore</Box>
            <Box className={"foot-category-link"}>
              <Link to="/">Home</Link>
              <Link to="/products">Perfumes</Link>
              {authMember && <Link to="/orders">Orders</Link>}
              <Link to="/help">Help</Link>
            </Box>
          </div>

          <div>
            <Box className={"foot-category-title"}>Find us</Box>
            <Box className={"foot-category-link"}>
              <span>{SHOP.address}</span>
              <span>{SHOP.street}</span>
              <span>{SHOP.phone}</span>
              <span>{SHOP.email}</span>
            </Box>
          </div>
        </div>

        <div className={"copyright-txt"}>
          © Perfume Shop. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
