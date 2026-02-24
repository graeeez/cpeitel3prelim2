import { useState } from "react";
import { skillList } from "./data";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
/**/ 
export default function App() {
  const [index, setIndex] = useState(0);

  const total = skillList.length;
  const item = skillList[index];

  function handleNextClick() {
    setIndex((i) => (i + 1) % total);
  }

  function handleBackClick() {
    setIndex((i) => (i - 1 + total) % total);
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        p: 2,
        bgcolor: "#f5f5f5",
      }}
    >
      <Card variant="outlined" sx={{ maxWidth: 650, width: "100%" }}>
        <CardHeader
          title="10 Things that Require Zero Talent"
          subheader="by Graciella Pastoral"
          titleTypographyProps={{ sx: { fontSize: 40, fontWeight: 500 } }}
        />

        <CardMedia
          component="img"
          height="250"
          sx={{ px: 2, pt: 1, objectFit: "contain" }}
          image={item.url}
          alt={item.alt}
        />

        <CardContent sx={{ px: 2 }}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{ fontSize: 30, fontWeight: 500 }}
          >
            {item.thing}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ fontSize: 20, lineHeight: 1.6 }}
          >
            {item.detail}
          </Typography>
        </CardContent>

        <Stack direction="row" spacing={2} sx={{ px: 2, pb: 2 }}>
          <Button
            variant="contained"
            onClick={handleBackClick}
            sx={{ px: 2, py: 1 }}
          >
            Back
          </Button>
          <Button
            variant="contained"
            onClick={handleNextClick}
            sx={{ px: 2, py: 1 }}
          >
            Next
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}