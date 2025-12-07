import React from "react";
import { SvgProps } from "../types";
import { useTheme } from "styled-components";

const Icon: React.FC<React.PropsWithChildren<SvgProps>> = (props) => {
  const { isDark } = useTheme()
  return (
    <img
      src= {isDark ? "/images/logo_dark.png" : "/images/logo.png"}
      height="32px"
      width="128px"
      alt="logo"
      style={{ marginBottom: "12px", marginTop: "12px" }}
    />
  );
};

export default Icon;
