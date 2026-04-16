import PageHeader from "@/components/layout/PageHeader";
import React from "react";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";
import { Button } from "@mui/material";

const CampaignEngine = () => {
  return (
    <PageHeader
      title="Campaign Engine"
      description="Create and manage user segments for targeted campaigns."
      //   actionLabel="Create Segment"
      extra={
        <Link href="/campaign-engine/add">
          <Button variant="contained" startIcon={<AddIcon />} size={"small"}>
            Create Campaign
          </Button>
        </Link>
      }
    />
  );
};

export default CampaignEngine;
