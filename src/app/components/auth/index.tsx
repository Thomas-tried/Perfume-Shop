import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import { Button, TextField } from "@mui/material";
import { T } from "../../../lib/types/common";
// import { compose } from "@reduxjs/toolkit";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
}));

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
  switchToLogin: () => void;
  switchToSignup: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const {
    signupOpen,
    loginOpen,
    handleSignupClose,
    handleLoginClose,
    switchToLogin,
    switchToSignup,
  } = props;
  const classes = useStyles();
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/

  const handleUsername = (e: T) => {
    setMemberNick(e.target.value);
  };

  const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  };

  const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && signupOpen) {
      handleSignupRequest().then();
    } else if (e.key === "Enter" && loginOpen) {
      handleLoginRequest().then();
    }
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);
      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);

      setAuthMember(result);
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);

      setAuthMember(result);
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  /** left panel with the photo (same in both popups) **/
  const artPanel = (
    <div className={"auth-art"}>
      <div className={"auth-art-text"}>
        <span className={"auth-brand"}>Perfume Shop</span>
        <span className={"auth-tagline"}>Scent, simply.</span>
        <span className={"auth-note"}>Delivery is always free</span>
      </div>
    </div>
  );

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={signupOpen}>
          <div className={"auth-card"}>
            {artPanel}
            <div className={"auth-form"}>
              <p className={"auth-eyebrow"}>New here?</p>
              <h2>Create account</h2>
              <TextField
                variant="standard"
                label="Username"
                fullWidth
                onChange={handleUsername}
              />
              <TextField
                variant="standard"
                label="Phone number"
                fullWidth
                onChange={handlePhone}
              />
              <TextField
                variant="standard"
                label="Password"
                type="password"
                fullWidth
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                className={"auth-submit"}
                variant="contained"
                fullWidth
                onClick={handleSignupRequest}
              >
                Signup
              </Button>
              <p className={"auth-switch"}>
                Already a member?{" "}
                <button type="button" onClick={switchToLogin}>
                  Login
                </button>
              </p>
            </div>
          </div>
        </Fade>
      </Modal>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={loginOpen}>
          <div className={"auth-card"}>
            {artPanel}
            <div className={"auth-form"}>
              <p className={"auth-eyebrow"}>Welcome back</p>
              <h2>Login</h2>
              <TextField
                variant="standard"
                label="Username"
                fullWidth
                onChange={handleUsername}
              />
              <TextField
                variant="standard"
                label="Password"
                type="password"
                fullWidth
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                className={"auth-submit"}
                variant="contained"
                fullWidth
                onClick={handleLoginRequest}
              >
                Login
              </Button>
              <p className={"auth-switch"}>
                Not a member yet?{" "}
                <button type="button" onClick={switchToSignup}>
                  Create account
                </button>
              </p>
            </div>
          </div>
        </Fade>
      </Modal>
    </div>
  );
}
