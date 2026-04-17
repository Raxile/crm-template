"use client";

import AddIcon from "@mui/icons-material/Add";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@mui/material";
import Link from "next/link";

const Bonuses = () => {
  return (
    <PageHeader
      title="Bonuses"
      description="Create, manage, and track promotional bonuses to boost engagement and player retention"
      extra={
        <Link href="/bonuses/add">
          <Button variant="contained" startIcon={<AddIcon />} size={"small"}>
            Create Bonus
          </Button>
        </Link>
      }
    />
  );
};

export default Bonuses;
