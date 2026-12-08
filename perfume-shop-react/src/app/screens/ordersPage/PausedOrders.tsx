import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePausedOrders } from "./selector";
import { Product } from "../../../lib/types/product";
import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { T } from "../../../lib/types/common";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import { OrderStatus } from "../../../lib/enums/order.enum";
import {
  sweetErrorHandling,
  sweetConfirmHandling,
} from "../../../lib/sweetAlert";

/** REDUX SLICE & SELECTOR */
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders }),
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);

  /** HELPERS */

  const findProduct = (order: Order, item: OrderItem): Product | undefined =>
    order.productData?.find(
      (ele: Product) => String(ele._id) === String(item.productId),
    );

  /** HANDLERS */

  const deleteOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const orderId = e.currentTarget.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.DELETE,
      };

      const confirmation = await sweetConfirmHandling(
        "Do you want to delete the order?",
      );
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const processOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      // PAYMENT PROCESS

      const orderId = e.currentTarget.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.PROCESS,
      };

      const confirmation = await sweetConfirmHandling(
        "Do you want to proceed with payment?",
        {
          title: "Confirm payment",
          icon: "question",
          confirmText: "Yes, pay now",
          confirmColor: "#2e7d32",
        },
      );

      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("2");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders.map((order: Order) => {
          // payment is blocked if any product in this order no longer exists
          const hasUnavailable = !!order.orderItems?.some(
            (item: OrderItem) => !findProduct(order, item),
          );

          return (
            <Box key={order._id} className={"order-main-box"}>
              <Box className={"order-box-scroll"}>
                {order?.orderItems?.map((item: OrderItem) => {
                  const product = findProduct(order, item);

                  const imagePath = product?.productImages?.[0]
                    ? `${serverApi}/${product.productImages[0]}`
                    : "/icons/noimage-list.svg";

                  return (
                    <Box key={item._id} className={"orders-name-price"}>
                      <img src={imagePath} className={"order-dish-img"} />
                      <p className={"title-dish"}>
                        {product ? product.productName : "Product unavailable"}
                      </p>
                      <Box className={"price-box"}>
                        <p>${item.itemPrice}</p>
                        <span className={"op"}>×</span>
                        <p>{item.itemQuantity}</p>
                        <span className={"op"}>=</span>
                        <p style={{ marginLeft: "15px" }}>
                          ${item.itemQuantity * item.itemPrice}
                        </p>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className={"total-price-box"}>
                <Box className={"box-total"}>
                  <p>Product price</p>
                  <p>${order.orderTotal - order.orderDelivery}</p>
                  <span className={"op"}>+</span>
                  <p>Delivery cost</p>
                  <p>Free</p>
                  <span className={"op"}>=</span>
                  <p>Total</p>
                  <p>${order.orderTotal}</p>
                </Box>
                {hasUnavailable && (
                  <p style={{ color: "#6D3A3C", margin: "0 15px" }}>
                    Some items are no longer available. Please cancel this
                    order.
                  </p>
                )}
                <Button
                  value={order._id}
                  variant="contained"
                  color="secondary"
                  className={"cancel-button"}
                  onClick={deleteOrderHandler}
                >
                  Cancel
                </Button>
                <Button
                  value={order._id}
                  variant="contained"
                  className={"pay-button"}
                  onClick={processOrderHandler}
                  disabled={hasUnavailable}
                >
                  Payment
                </Button>
              </Box>
            </Box>
          );
        })}

        {(!pausedOrders || pausedOrders.length === 0) && (
          <p className={"empty-state"}>No orders here yet.</p>
        )}
      </Stack>
    </TabPanel>
  );
}
