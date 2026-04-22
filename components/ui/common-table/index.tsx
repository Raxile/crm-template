"use client";

import React, { useState, useRef, useEffect, startTransition } from "react";
import type { ReactNode } from "react";
import CopyCellContent from "./CopyCellContent";
import {
  Card,
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Switch,
  Skeleton,
  CircularProgress,
  Tooltip,
  useMediaQuery,
  TableSortLabel,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import tableStyles from "./table.module.css";
import { useTheme } from "@mui/material/styles";
import ImageViewer from "./ImageViewer";
import { formatDate } from "@/utils";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ArticleIcon from "@mui/icons-material/Article";
import DataObjectIcon from "@mui/icons-material/DataObject";
import DescriptionIcon from "@mui/icons-material/Description";
import TableChartIcon from "@mui/icons-material/TableChart";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import FileViewer from "./FileViewer";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import { usePathname } from "next/navigation";
import { darken, lighten } from "@mui/system";
import type {
  TableColumn,
  TableAction,
  RowData,
  TotalConfig,
  FileType,
} from "./types";

const formatHeaderText = (
  headerText: unknown,
  column?: TableColumn,
): ReactNode => {
  if (!headerText) return "";
  if (typeof headerText !== "string") return String(headerText);
  return column?.headerNotFormat
    ? headerText
    : headerText
        .toLowerCase()
        .split(/[\s_]+/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

interface TruncatedTextProps {
  text: unknown;
  maxWidth?: number;
  onClick?: () => void;
  className?: string;
}

const TruncatedText = ({
  text,
  maxWidth = 260,
  onClick,
  className = "",
}: TruncatedTextProps) => {
  const displayText = text != null && text !== "" ? String(text) : null;
  const textRef = useRef<HTMLElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const checkOverflow = () => {
      setIsOverflowing(el.scrollWidth > el.clientWidth);
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [text, maxWidth]);

  if (!displayText) return <span className={className}>-</span>;

  const content = (
    <Typography
      ref={textRef}
      onClick={onClick}
      className={`text-sm ${className}`}
      sx={{
        maxWidth,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        display: "block",
        cursor: onClick ? "pointer" : "inherit",
      }}
    >
      {displayText}
    </Typography>
  );

  if (isOverflowing) {
    return (
      <Tooltip
        title={displayText}
        placement="top-start"
        arrow
        enterDelay={500}
        leaveDelay={200}
      >
        {content}
      </Tooltip>
    );
  }

  return content;
};

interface CommonTableProps {
  columns?: TableColumn[];
  data?: RowData[];
  actions?: TableAction[] | ((row: RowData) => TableAction[]);
  page?: number;
  rowsPerPage?: number;
  totalRows?: number;
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  onActionClick?: (action: TableAction, row: RowData) => void;
  stickyActions?: boolean;
  minWidth?: string;
  loading?: boolean;
  loadingRows?: number;
  pagination?: boolean;
  carouselKey?: string | null;
  expandedHeaders?: (string | TableColumn)[] | null;
  expandedRows?: (string | number)[] | null;
  onExpandRow?: ((rowId: string | number) => void) | null;
  sortOrder?: "asc" | "desc" | "";
  sortKey?: string;
  onSortChange?: (key: string) => void;
  tableId?: string;
  showTotalRow?: boolean;
  totalColumns?: Record<string, TotalConfig>;
  noCard?: boolean;
}

const CommonTable = ({
  columns = [],
  data = [],
  actions = [],
  page = 0,
  rowsPerPage = 10,
  totalRows = 0,
  onPageChange,
  onRowsPerPageChange,
  onActionClick,
  stickyActions = false,
  minWidth = "1200px",
  loading = false,
  loadingRows = 5,
  pagination = true,
  carouselKey = null,
  expandedHeaders = null,
  expandedRows: expandedRowsProp = null,
  onExpandRow = null,
  sortOrder = "",
  sortKey = "",
  onSortChange = () => {},
  tableId = "",
  showTotalRow = false,
  totalColumns = {},
  noCard = false,
}: CommonTableProps) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [imageViewerSrc, setImageViewerSrc] = useState("");
  const [imageViewerTitle, setImageViewerTitle] = useState("");
  const [localExpandedRows, setLocalExpandedRows] = useState<
    (string | number)[]
  >([]);
  const pathname = usePathname();

  const STORAGE_KEY = `commonTableColumnOrder_${pathname}_${tableId}`;

  const [orderedColumns, setOrderedColumns] = useState<TableColumn[]>(columns);
  const draggedKeyRef = useRef<string | null>(null);

  const getTotal = (columnKey: string): number | string | null => {
    const config = totalColumns[columnKey];
    if (!config) return null;

    if (typeof config === "function") {
      return config(data);
    }
    if (config === "sum") {
      return data.reduce((sum, row) => {
        const val = Number.parseFloat(String(row[columnKey] ?? ""));
        return sum + (Number.isNaN(val) ? 0 : val);
      }, 0);
    }
    if (config === "count") {
      return data.length;
    }
    return null;
  };

  const handleDragStart = (key: string) => {
    draggedKeyRef.current = key;
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDrop = (targetKey: string) => {
    const draggedKey = draggedKeyRef.current;
    if (!draggedKey || draggedKey === targetKey) return;

    const oldIndex = orderedColumns.findIndex((c) => c.key === draggedKey);
    const newIndex = orderedColumns.findIndex((c) => c.key === targetKey);

    const updated = [...orderedColumns];
    const [moved] = updated.splice(oldIndex, 1);
    if (moved) updated.splice(newIndex, 0, moved);

    setOrderedColumns(updated);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated.map((elem) => elem.key)),
    );
    draggedKeyRef.current = null;
  };

  const scrollSpeed = 20;
  const rightEdgeThreshold = 100;
  const leftEdgeThreshold = rightEdgeThreshold / 2;

  useEffect(() => {
    if (!isDragging) return;

    const handleDragOver = (e: DragEvent) => {
      const container = scrollRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const distanceFromLeft = e.clientX - rect.left;
      const distanceFromRight = rect.right - e.clientX;

      if (distanceFromLeft < leftEdgeThreshold) {
        container.scrollLeft -= scrollSpeed;
      }
      if (distanceFromRight < rightEdgeThreshold) {
        container.scrollLeft += scrollSpeed;
      }
    };

    document.addEventListener("dragover", handleDragOver);
    return () => document.removeEventListener("dragover", handleDragOver);
  }, [isDragging, leftEdgeThreshold]);

  useEffect(() => {
    const savedOrder = localStorage.getItem(STORAGE_KEY);

    if (!savedOrder) {
      startTransition(() => setOrderedColumns(columns));
      return;
    }

    try {
      const parsedKeys = JSON.parse(savedOrder) as string[];
      const newKeys = columns.map((c) => c.key);

      const isValid =
        parsedKeys.length === newKeys.length &&
        parsedKeys.every((key) => newKeys.includes(key));

      if (!isValid) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newKeys));
        startTransition(() => setOrderedColumns(columns));
        return;
      }

      const reordered = parsedKeys
        .map((key) => columns.find((col) => col.key === key))
        .filter((col): col is TableColumn => col !== undefined);

      startTransition(() => setOrderedColumns(reordered));
    } catch {
      startTransition(() => setOrderedColumns(columns));
    }
  }, [columns, pathname, tableId, STORAGE_KEY]);

  const [viewer, setViewer] = useState<{
    open: boolean;
    src: string;
    type: FileType | string;
    title: string;
  }>({
    open: false,
    src: "",
    type: "",
    title: "",
  });

  const openFileViewer = (
    fileUrl: string,
    fileType: FileType | string,
    fileName = "File",
  ) => {
    setViewer({ open: true, src: fileUrl, type: fileType, title: fileName });
  };

  const closeFileViewer = () => {
    setViewer({ open: false, src: "", type: "", title: "" });
  };

  const expandedRows = onExpandRow
    ? (expandedRowsProp ?? [])
    : localExpandedRows;

  const toggleExpand = (rowId: string | number) => {
    if (onExpandRow) {
      onExpandRow(rowId);
      return;
    }
    setLocalExpandedRows((prev) =>
      prev.includes(rowId)
        ? prev.filter((id) => id !== rowId)
        : [...prev, rowId],
    );
  };

  const openImageViewer = (src: string, title = "") => {
    setImageViewerSrc(src);
    setImageViewerTitle(title);
    setImageViewerOpen(true);
  };

  const closeImageViewer = () => {
    setImageViewerOpen(false);
    setImageViewerSrc("");
    setImageViewerTitle("");
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    row: RowData,
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const handleActionClick = (action: TableAction, row: RowData) => {
    if (onActionClick) {
      onActionClick(action, row);
    }
    handleMenuClose();
  };

  const getRowActions = (row: RowData): TableAction[] =>
    typeof actions === "function" ? actions(row) : actions;

  const getRowId = (row: RowData, index: number): string | number =>
    (row["id"] as string | number | undefined) ?? index;

  const getFileType = (url: string): FileType => {
    const ext = url.split(".").pop()?.toLowerCase();
    if (!ext) return "unknown";
    if (["png", "jpg", "jpeg", "webp"].includes(ext)) return "image";
    if (ext === "pdf") return "pdf";
    if (["txt", "csv"].includes(ext)) return "text";
    if (ext === "json") return "json";
    if (["doc", "docx"].includes(ext)) return "doc";
    if (["xls", "xlsx"].includes(ext)) return "excel";
    return "unknown";
  };

  const getFallbackIcon = (type: FileType): ReactNode => {
    switch (type) {
      case "pdf":
        return <PictureAsPdfIcon sx={{ fontSize: 22, color: "red" }} />;
      case "text":
        return <ArticleIcon sx={{ fontSize: 22 }} />;
      case "json":
        return <DataObjectIcon sx={{ fontSize: 22 }} />;
      case "doc":
        return <DescriptionIcon sx={{ fontSize: 22, color: "#1a73e8" }} />;
      case "excel":
        return <TableChartIcon sx={{ fontSize: 22, color: "green" }} />;
      default:
        return <InsertDriveFileIcon sx={{ fontSize: 22 }} />;
    }
  };

  const renderCellContent = (column: TableColumn, row: RowData): ReactNode => {
    if (typeof column.render === "function") {
      return column.render(row);
    }

    const value: unknown = row[column.key];

    switch (column.type) {
      case "avatar": {
        const avatarSrc = column.getAvatarSrc
          ? column.getAvatarSrc(row)
          : String(value ?? "");
        const title = column.getTitle
          ? column.getTitle(row)
          : String(row[column.titleKey ?? ""] ?? "-");
        const subtitle = column.getSubtitle
          ? column.getSubtitle(row)
          : String(row[column.subtitleKey ?? ""] ?? "-");
        const size = column.avatarSize ?? 48;
        return (
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarSrc}
              alt="avatar"
              style={{
                width: size,
                height: size,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <div className="flex flex-col">
              <Typography className="text-sm font-medium">{title}</Typography>
              <Typography className="text-xs text-gray-500">
                {subtitle}
              </Typography>
            </div>
          </div>
        );
      }

      case "image": {
        const rawSrc = column.getSrc
          ? column.getSrc(row)
          : column.getValue
            ? column.getValue(value, row)
            : value;
        const imgTitle = column.getTitle
          ? column.getTitle(row)
          : String(row["name"] ?? row["title"] ?? row["id"] ?? "");
        if (!rawSrc) return "-";
        const resolvedSrc = typeof rawSrc === "string" ? rawSrc : "";
        if (!resolvedSrc) return "-";
        return (
          <Box className="inline-flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              onClick={() => openImageViewer(resolvedSrc, imgTitle)}
              src={resolvedSrc}
              alt={imgTitle}
              style={{
                height: 40,
                width: 40,
                objectFit: "cover",
                borderRadius: 6,
                cursor: "zoom-in",
              }}
            />
          </Box>
        );
      }

      case "file": {
        const raw = column.getSrc
          ? column.getSrc(row)
          : column.getValue
            ? column.getValue(value, row)
            : value;

        if (!raw) return "-";

        const isMultiple = Array.isArray(raw);
        const files: unknown[] = isMultiple ? (raw as unknown[]) : [raw];

        const normalize = (file: unknown): string =>
          typeof file === "string"
            ? file
            : ((file as { url?: string } | null)?.url ?? "");

        return (
          <Box className="flex items-center gap-2 flex-wrap">
            {files.map((file, index) => {
              const fileUrl = normalize(file);
              const fileName = fileUrl.split("/").pop() ?? "File";
              const fileType = getFileType(fileUrl);

              return (
                <Box
                  key={index}
                  onClick={() =>
                    column.onClickFile
                      ? column.onClickFile(fileUrl, fileType, row)
                      : openFileViewer(fileUrl, fileType, fileName)
                  }
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "6px",
                    border: "1px solid #e0e0e0",
                    background: "#fafafa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    overflow: "hidden",
                  }}
                >
                  {fileType === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={fileUrl}
                      alt={fileName}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    getFallbackIcon(fileType)
                  )}
                </Box>
              );
            })}
          </Box>
        );
      }

      case "switch":
        return value ? (
          <Switch
            checked={Boolean(value)}
            color="primary"
            size="small"
            disabled
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#10b981",
                "&:hover": { backgroundColor: "rgba(16, 185, 129, 0.08)" },
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#10b981",
              },
            }}
          />
        ) : (
          "-"
        );

      case "toggle":
        return (
          <Switch
            checked={Boolean(
              column.getValue ? column.getValue(value, row) : value,
            )}
            onChange={(event) => {
              if (column.onToggle) {
                column.onToggle(row, event.target.checked);
              }
            }}
            color="primary"
            size="small"
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#ffffff",
                "&:hover": { backgroundColor: "rgba(156, 39, 176, 0.08)" },
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#9c27b0",
              },
              "& .MuiSwitch-thumb": { boxShadow: "0 2px 4px rgba(0,0,0,0.2)" },
            }}
          />
        );

      case "chip":
        return (
          <Chip
            className="capitalize text-xs"
            variant="filled"
            color={
              column.getColor
                ? (column.getColor(value, row) as "default")
                : "default"
            }
            label={String(
              column.getValue
                ? (column.getValue(value, row) ?? "-")
                : (value ?? "-"),
            )}
            size="small"
          />
        );

      case "badges":
        return (
          <Chip
            className="capitalize text-xs"
            variant="filled"
            color={value ? "success" : "default"}
            label={value === true ? "Yes" : "No"}
            size="small"
          />
        );

      case "currency":
        return (
          <Typography className="text-sm font-medium">
            {value
              ? `${column.currencySymbol ?? ""}${Number(value).toFixed(2)}`
              : "-"}
          </Typography>
        );

      case "date":
        return (
          <Typography className="text-sm">
            {column.getValue
              ? formatDate(
                  column.getValue(value, row) as
                    | string
                    | number
                    | Date
                    | null
                    | undefined,
                ) || "-"
              : formatDate(
                  value as string | number | Date | null | undefined,
                ) || "-"}
          </Typography>
        );

      case "text":
        return (
          <TruncatedText
            {...(column.onClick ? { onClick: () => column.onClick!(row) } : {})}
            text={column.getValue ? column.getValue(value, row) : value}
            maxWidth={
              typeof column.maxWidth === "number" ? column.maxWidth : 260
            }
            className={
              column.onClick ? "cursor-pointer text-blue-600 underline" : ""
            }
          />
        );

      default:
        return (
          <TruncatedText
            text={column.getValue ? column.getValue(value, row) : value}
            maxWidth={
              typeof column.maxWidth === "number" ? column.maxWidth : 260
            }
          />
        );
    }
  };

  const stickyStyle = stickyActions
    ? {
        position: "sticky" as const,
        right: 0,
        background: theme.palette.background.paper,
        zIndex: 10,
        boxShadow: "-2px 0 4px rgba(0,0,0,0.1)",
      }
    : {};

  const stickyCellStyle = stickyActions
    ? {
        position: "sticky" as const,
        right: 0,
        background: theme.palette.background.paper,
        zIndex: 10,
        boxShadow: "-2px 0 4px rgba(0,0,0,0.1)",
      }
    : {};

  const getColumnSizeStyle = (column: TableColumn): React.CSSProperties => {
    if (column.maxWidth) {
      const maxWidthValue =
        typeof column.maxWidth === "number"
          ? `${column.maxWidth}px`
          : column.maxWidth;
      return {
        maxWidth: maxWidthValue,
        minWidth: maxWidthValue,
        width: maxWidthValue,
      };
    }
    return {};
  };

  const renderActions = (row: RowData): ReactNode => {
    const rowActions = getRowActions(row);

    if (isMobile) {
      return (
        <div className="flex items-center gap-1">
          <IconButton
            size="small"
            sx={{
              color:
                theme.palette.mode === "dark"
                  ? theme.palette.grey[300]
                  : theme.palette.grey[600],
              "&:hover": {
                backgroundColor: theme.palette.action.hover,
                color:
                  theme.palette.mode === "dark"
                    ? theme.palette.grey[100]
                    : theme.palette.grey[800],
              },
            }}
            onClick={(e) => handleMenuOpen(e, row)}
            title="More actions"
          >
            <i className="ri-more-2-fill text-sm" />
          </IconButton>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-2">
        {rowActions.map((action) => (
          <Tooltip key={action.label} title={action.label} arrow>
            <IconButton
              size="small"
              disabled={!!action.disabled}
              sx={{
                color:
                  theme.palette.mode === "dark"
                    ? theme.palette.grey[300]
                    : theme.palette.grey[600],
                "&:hover": {
                  backgroundColor: theme.palette.action.hover,
                  color:
                    theme.palette.mode === "dark"
                      ? theme.palette.grey[100]
                      : theme.palette.grey[800],
                },
              }}
              onClick={() => handleActionClick(action, row)}
            >
              <i className={`${action.icon} text-sm`} />
            </IconButton>
          </Tooltip>
        ))}
      </div>
    );
  };

  const renderHeaderCell = (column: TableColumn): ReactNode => {
    if (column.isSortable) {
      return (
        <TableSortLabel
          active={sortKey === column.key}
          direction={(sortOrder as "asc" | "desc") || "asc"}
          onClick={() => onSortChange(column.key)}
          hideSortIcon={sortKey !== column.key}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color:
                sortKey === column.key
                  ? "primary.main"
                  : "text.secondary",
              fontWeight: sortKey === column.key ? 600 : 400,
            }}
          >
            {formatHeaderText(column.header, column)}
            {sortKey !== column.key && (
              <UnfoldMoreIcon fontSize="small" sx={{ opacity: 0.4 }} />
            )}
          </Box>
        </TableSortLabel>
      );
    }
    if (column.rowHeader) {
      return column.rowHeader(column.header, column);
    }
    return formatHeaderText(column.header, column);
  };

  const renderLoadingCell = (column: TableColumn): ReactNode => {
    if (column.key === "actions") {
      return (
        <Box className="flex justify-center">
          <Skeleton variant="circular" width={24} height={24} />
        </Box>
      );
    }
    if (column.type === "avatar") {
      return (
        <div className="flex items-center gap-3">
          <Skeleton
            variant="circular"
            width={column.avatarSize ?? 50}
            height={column.avatarSize ?? 50}
          />
          <div className="flex flex-col gap-1">
            <Skeleton variant="text" width={120} height={16} />
            <Skeleton variant="text" width={80} height={12} />
          </div>
        </div>
      );
    }
    return <Skeleton variant="text" width="80%" height={16} />;
  };

  const renderDataCell = (column: TableColumn, row: RowData): ReactNode => {
    if (column.key === "actions") return renderActions(row);
    if (column.isCopy) {
      const rawVal = column.getValue
        ? (column.getValue(row[column.key], row) ?? "")
        : (row[column.key] ?? "");
      return <CopyCellContent value={safeToString(rawVal)} />;
    }
    return renderCellContent(column, row);
  };

  const renderCarouselSubTable = (carouselData: RowData[]): ReactNode => (
    <Box>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            {(
              expandedHeaders ??
              Object.keys(carouselData[0] ?? {}).slice(0, 8)
            ).map((header) => (
              <th key={typeof header === "string" ? header : header.key}>
                {typeof header === "string"
                  ? formatHeaderText(header)
                  : formatHeaderText(header.header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {carouselData.map((item, itemIndex) => (
            <tr key={`carousel-${safeToString(item["id"] ?? itemIndex)}`}>
              {(expandedHeaders ?? Object.keys(item ?? {}).slice(0, 8)).map((header) => {
                const key = typeof header === "string" ? header : header.key;
                return (
                  <td key={key} className="!plb-1">
                    {typeof header === "object"
                      ? renderCellContent(header, item)
                      : safeToString(item[key])}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );

  const renderTbodyContent = (): ReactNode => {
    if (loading) {
      return Array.from({ length: loadingRows }, (_, i) => i).map((skeletonId) => (
        <tr key={`loading-${skeletonId}`}>
          {orderedColumns.map((column) => (
            <td
              key={column.key}
              className="!plb-1"
              style={{
                ...(column.key === "actions" ? stickyCellStyle : {}),
                ...getColumnSizeStyle(column),
                ...(column.key === "actions" ? {} : { overflow: "hidden" }),
              }}
            >
              {renderLoadingCell(column)}
            </td>
          ))}
        </tr>
      ));
    }
    if (data.length === 0) {
      return (
        <tr>
          <td colSpan={columns.length} className="text-center py-8">
            <Box className="flex flex-col items-center justify-center">
              <i className="ri-database-2-line text-4xl text-gray-400 mb-2" />
              <Typography variant="h6" color="text.secondary" className="mb-1">
                No Data Found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No records available to display.
              </Typography>
            </Box>
          </td>
        </tr>
      );
    }
    return data.map((row, rowIndex) => {
      const rowId = getRowId(row, rowIndex);
      const carouselData = carouselKey ? row[carouselKey] : undefined;
      const isCarouselArray = Array.isArray(carouselData);

      return (
        <React.Fragment key={`row-${rowId}-${rowIndex}`}>
          <tr>
            {carouselKey && (
              <td style={{ width: 48 }}>
                {isCarouselArray &&
                (carouselData as unknown[]).length > 0 ? (
                  <IconButton size="small" onClick={() => toggleExpand(rowId)}>
                    {expandedRows.includes(rowId) ? (
                      <KeyboardArrowUpIcon />
                    ) : (
                      <KeyboardArrowDownIcon />
                    )}
                  </IconButton>
                ) : null}
              </td>
            )}
            {orderedColumns.map((column) => (
              <td
                key={column.key}
                className="!plb-1"
                style={{
                  ...(column.key === "actions" ? stickyCellStyle : {}),
                  ...getColumnSizeStyle(column),
                  ...(column.key === "actions" ? {} : { overflow: "hidden" }),
                  ...getMuiColor(column.getColumnsColor?.(row[column.key], row)),
                }}
              >
                {renderDataCell(column, row)}
              </td>
            ))}
          </tr>

          {carouselKey && isCarouselArray && expandedRows.includes(rowId) && (
            <tr>
              <td
                colSpan={columns.length + 1}
                style={{ padding: 12, paddingLeft: 30, paddingRight: 30 }}
              >
                {renderCarouselSubTable(carouselData as RowData[])}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    });
  };

  const safeToString = (v: unknown): string => {
    if (v == null) return "-";
    if (typeof v === "string") return v;
    if (typeof v === "object") return JSON.stringify(v);
    return `${v as string | number | boolean}`;
  };

  const getMuiColor = (colorType: string | undefined): React.CSSProperties => {
    if (!colorType) return { color: "inherit" };

    const palette = theme.palette as unknown as Record<string, unknown>;
    const paletteEntry = palette[colorType];
    if (
      !paletteEntry ||
      typeof paletteEntry !== "object" ||
      !("main" in paletteEntry)
    ) {
      return { color: "inherit" };
    }

    const mainColor = (paletteEntry as { main: string }).main;
    const isDark = theme.palette.mode === "dark";
    const background = isDark
      ? darken(mainColor, 0.6)
      : lighten(mainColor, 0.85);

    return { backgroundColor: background, color: mainColor };
  };

  const content = (
    <>
      <div style={{ overflowX: "auto", position: "relative" }} ref={scrollRef}>
        <table className={tableStyles.table} style={{ minWidth }}>
          <thead>
            <tr>
              {carouselKey && <th />}
              {orderedColumns.map((column) => (
                <th
                  key={column.key}
                  draggable={column.key !== "actions"}
                  onDragStart={() =>
                    column.key !== "actions" && handleDragStart(column.key)
                  }
                  onDragOver={(e) =>
                    column.key !== "actions" && e.preventDefault()
                  }
                  onDragEnd={handleDragEnd}
                  onDrop={() =>
                    column.key !== "actions" && handleDrop(column.key)
                  }
                  style={{
                    ...(column.key === "actions" ? stickyStyle : {}),
                    ...getColumnSizeStyle(column),
                    cursor: column.key === "actions" ? "default" : "grab",
                    userSelect: "none",
                  }}
                  onMouseDown={(e) => {
                    if (column.key !== "actions") {
                      e.currentTarget.style.cursor = "grabbing";
                    }
                  }}
                  onMouseUp={(e) => {
                    if (column.key !== "actions") {
                      e.currentTarget.style.cursor = "grab";
                    }
                  }}
                >
                  {renderHeaderCell(column)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {renderTbodyContent()}
          </tbody>
          {showTotalRow && data.length > 0 && (
            <tfoot>
              <tr
                style={{
                  background:
                    theme.palette.mode === "dark" ? "#1e1e1e" : "#fafafa",
                  borderTop: `2px solid ${theme.palette.divider}`,
                }}
              >
                {carouselKey && <td />}
                {orderedColumns.map((column, index) => {
                  const total = getTotal(column.key);
                  let footCell: ReactNode = "";
                  if (index === 0) {
                    footCell = <strong>Total</strong>;
                  } else if (total !== null) {
                    footCell = (
                      <strong>
                        {column.type === "currency"
                          ? `₹${Number(total).toFixed(2)}`
                          : total}
                      </strong>
                    );
                  }
                  return (
                    <td
                      key={column.key}
                      style={{
                        padding: "10px 12px",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        textAlign:
                          column.type === "currency" ? "right" : "left",
                        ...(column.key === "actions" ? stickyCellStyle : {}),
                      }}
                    >
                      {footCell}
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {pagination && totalRows > 0 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 1,
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="body2">Rows per page:</Typography>
            <Box
              component="select"
              value={rowsPerPage}
              onChange={(e) =>
                onRowsPerPageChange?.(Number.parseInt(e.target.value, 10))
              }
              disabled={loading}
              sx={(theme) => ({
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 1,
                px: 1,
                py: 0.5,
                fontSize: "0.875rem",
                color: theme.palette.text.primary,
                backgroundColor: theme.palette.background.paper,
                outline: "none",
                cursor: loading ? "not-allowed" : "pointer",
              })}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </Box>
          </Box>

          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {loading ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CircularProgress size={16} />
                <span>Loading...</span>
              </Box>
            ) : (
              `${page * rowsPerPage + 1}-${Math.min(
                (page + 1) * rowsPerPage,
                totalRows,
              )} of ${totalRows}`
            )}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <IconButton
              disabled={page === 0 || loading}
              onClick={() => onPageChange?.(page - 1)}
              size="small"
            >
              <i className="ri-arrow-left-s-line" />
            </IconButton>

            <IconButton
              disabled={
                page >= Math.ceil(totalRows / rowsPerPage) - 1 || loading
              }
              onClick={() => onPageChange?.(page + 1)}
              size="small"
            >
              <i className="ri-arrow-right-s-line" />
            </IconButton>
          </Box>
        </Box>
      )}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        {selectedRow &&
          getRowActions(selectedRow).map((action) => (
            <MenuItem
              key={action.label}
              onClick={() => handleActionClick(action, selectedRow)}
            >
              <i className={`${action.icon} mr-2`} />
              {action.label}
            </MenuItem>
          ))}
      </Menu>

      <ImageViewer
        open={imageViewerOpen}
        src={imageViewerSrc}
        title={imageViewerTitle}
        onClose={closeImageViewer}
      />

      <FileViewer
        open={viewer.open}
        src={viewer.src}
        type={viewer.type}
        title={viewer.title}
        onClose={closeFileViewer}
      />
    </>
  );

  if (noCard) return content;
  return <Card sx={{ overflow: "clip" }}>{content}</Card>;
};

export default CommonTable;
