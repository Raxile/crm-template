import PageHeader from "@/components/layout/PageHeader";
import React from "react";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";
import { Button } from "@mui/material";

const TemplateManagement = () => {
  return (
    <PageHeader
      title="Template Management"
      description="Create and manage reusable message templates across channels."
      extra={
        <Link href="/template-management/add">
          <Button variant="contained" startIcon={<AddIcon />} size="small">
            Create Template
          </Button>
        </Link>
      }
    />
  );
};

export default TemplateManagement;
