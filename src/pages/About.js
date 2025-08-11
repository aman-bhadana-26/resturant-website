import React from "react";
import Layout from "./../components/Layout/Layout";
import { Box, Typography } from "@mui/material";

const About = () => {
  return (
    <Layout>
      <Box
        sx={{
          my: 15,
          textAlign: "center",
          p: 2,
          "& h4": {
            fontWeight: "bold",
            my: 2,
            fontSize: "2rem",
          },
          "& p": {
            textAlign: "justify",
          },
          "@media (max-width:600px)": {
            mt: 0,
            "& h4 ": {
              fontSize: "1.5rem",
            },
          },
        }}
      >
        <Typography variant="h4">Welcome To My Resturant</Typography>
        <p>
          Welcome to My Resturant! We believe that the best meals are shared with family and friends, which is why we’ve created a place that feels like home. Our journey began with a simple idea: to bring the vibrant, authentic flavors of India to our community.

        </p>
        <br />
        <p>
         Our menu is a celebration of India's diverse culinary landscape, from the fluffy idli and crispy dosa served with our perfectly spiced sambhar, to rich and creamy paneer curries. We also proudly feature specialties inspired by Gujarati home cooking and comforting classics like our hearty chola. Each dish is made with love, using traditional recipes and the freshest ingredients, to give you a true taste of India.
        </p>
      </Box>
    </Layout>
  );
};

export default About;
