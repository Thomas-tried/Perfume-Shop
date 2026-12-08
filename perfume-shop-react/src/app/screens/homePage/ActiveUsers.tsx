import React from "react";
import { Box, Container } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR */
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <section className={"section active-users-frame"}>
      <Container>
        <div className={"section-head"}>
          <h2 className={"section-title"}>Active members</h2>
        </div>

        <div className={"members-row"}>
          {topUsers.length !== 0 ? (
            topUsers.map((member: Member) => (
              <div key={member._id} className={"member"}>
                <img
                  src={`${serverApi}/${member.memberImage}`}
                  alt={member.memberNick}
                />
                <div className={"member-nickname"}>{member.memberNick}</div>
              </div>
            ))
          ) : (
            <Box className="no-data">No active members yet.</Box>
          )}
        </div>
      </Container>
    </section>
  );
}
