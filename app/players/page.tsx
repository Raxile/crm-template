"use client";
import { Box, Typography } from "@mui/material";
const Players = ()=>{

    return (
        <Box
        sx={{
          height: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h4" sx={{fontWeight:600}}>
          Players
        </Typography>
      </Box>
    )
}

export default Players





