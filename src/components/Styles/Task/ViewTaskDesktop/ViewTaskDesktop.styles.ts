export const ViewTaskDesktopPage = {
  height: "100%",
  minHeight: 0,
};

export const ViewTaskDesktopCardSurfaceStyle1 = {
  p: 3,
  height: "100%",
  minHeight: 0,
  boxSizing: "border-box",
  borderRadius: 4,
  borderColor: "divider",
  bgcolor: "background.default",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
} as const;

export const ViewTaskDesktopBoxLayoutStyle2 = { display: "flex", justifyContent: "start", alignItems: "center", gap: 1.5, minHeight: 40 };

export const ViewTaskDesktopBoxLayoutStyle3 = { display: "flex", alignItems: "center", gap: 1.25 };

export const ViewTaskDesktopBoxLayoutStyle4 = { display: "flex", justifyContent: "center", alignItems: "center", gap: 1, color: "text.secondary" };

export const ViewTaskDesktopTypographyTextStyle5 = { fontSize: 14, fontWeight: 600 };

export const ViewTaskDesktopTypographyTextStyle6 = { fontSize: 14, color: "text.secondary" };

export const ViewTaskDesktopDividerSpacingStyle7 = { marginY: 1 };

export const ViewTaskDesktopCardSurfaceStyle8 = {
  borderRadius: 3,
  mb: 2,
  p: 1.5,
  borderColor: "divider",
  bgcolor: "background.paper",
  boxShadow: "0 3px 14px rgba(15, 23, 42, 0.035)",
} as const;

export const ViewTaskDesktopBoxLayoutStyle9 = { display: "flex", justifyContent: "flex-start", alignItems: "center", gap: 1.75, p: 1, minHeight: 64 };

export const ViewTaskDesktopAvatarTextStyle10 = { width: 44, height: 44, bgcolor: "action.selected", color: "primary.main", borderRadius: 2 };

export const ViewTaskDesktopTypographyTextStyle11 = { fontSize: 24, fontWeight: 700, lineHeight: 1.25, overflowWrap: "anywhere" };

export const ViewTaskDesktopBoxLayoutStyle12 = { display: "flex", justifyContent: "flex-end", alignItems: "center", flexWrap: "wrap", gap: 1, p: 1, height: "100%" };

export const ViewTaskDesktopMainGrid = {
  display: "grid",
  gridTemplateColumns: "minmax(260px, 1fr) minmax(0, 2fr)",
  gridTemplateRows: "minmax(0, 1fr)",
  gap: 1,
  flex: "1 1 0",
  minHeight: 0,
  overflow: "hidden",
};

export const ViewTaskDesktopMainGridColumn = {
  minWidth: 0,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};

export const ViewTaskDesktopButtonSurfaceStyle13 = {
  backgroundColor: "background.paper",
  borderRadius: 2,
  borderColor: "divider",
  color: "text.primary",
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    borderColor: "divider",
    backgroundColor: "action.hover",
    boxShadow: "none",
  },
  "&:focus": { boxShadow: "none" },
} as const;

export const ViewTaskDesktopButtonSurfaceStyle14 = {
  backgroundColor: "background.paper",
  borderRadius: 2,
  borderColor: "divider",
  color: "text.primary",
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    borderColor: "divider",
    backgroundColor: "action.hover",
    boxShadow: "none",
  },
  "&:focus": { boxShadow: "none" },
} as const;

export const ViewTaskDesktopButtonSurfaceStyle15 = {
  backgroundColor: "background.paper",
  borderRadius: 2,
  borderColor: "divider",
  color: "text.primary",
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    borderColor: "divider",
    backgroundColor: "action.hover",
    boxShadow: "none",
  },
  "&:focus": { boxShadow: "none" },
} as const;

export const ViewTaskDesktopCardSurfaceStyle16 = {
  width: "100%",
  minHeight: 0,
  height: "100%",
  borderRadius: 3,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
} as const;

export const ViewTaskDesktopBoxSurfaceStyle17 = {
  width: 36,
  height: 36,
  display: "grid",
  placeItems: "center",
  borderRadius: 1.5,
  bgcolor: "action.selected",
  color: "primary.main",
} as const;

export const ViewTaskDesktopTypographyTextStyle18 = { fontWeight: 700 };

export const ViewTaskDesktopCardHeaderSurfaceStyle19 = {
  px: 2.5,
  py: 2,
  borderBottom: "1px solid",
  borderColor: "divider",
} as const;

export const ViewTaskDesktopCardContentLayoutStyle20 = {
  flex: 1,
  minHeight: 0,
  overflowY: "auto",
  p: 2.5,
  "&:last-child": { pb: 2.5 },
} as const;

export const ViewTaskDesktopBoxLayoutStyle21 = { display: "flex", flexDirection: "column", gap: 2 };

export const ViewTaskDesktopInfoMetaGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 1,
};

export const ViewTaskDesktopInfoMetaTile = {
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 0.75,
  p: 1.25,
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2,
  bgcolor: "background.default",
  "& .MuiTypography-overline": {
    lineHeight: 1.2,
    letterSpacing: 0.7,
    fontWeight: 700,
  },
};

export const ViewTaskDesktopInfoDateTile = {
  minWidth: 0,
  p: 1.25,
  borderRadius: 2,
  bgcolor: "action.hover",
};

export const ViewTaskDesktopInfoDescription = {
  p: 1.5,
  borderLeft: "3px solid",
  borderColor: "primary.main",
  borderRadius: "0 8px 8px 0",
  bgcolor: "background.default",
  "& .MuiTypography-overline": {
    lineHeight: 1.2,
    letterSpacing: 0.7,
    fontWeight: 700,
  },
};

export const ViewTaskDesktopTypographyLayoutStyle22 = { display: "block", mb: 0.75 };

export const ViewTaskDesktopChipTextStyle23 = (vars: Record<string, any>) => ({
  bgcolor: vars.status?.bgColor,
  color: vars.status?.color,
  fontWeight: 600,
});

export const ViewTaskDesktopTypographyLayoutStyle24 = { display: "block", mb: 0.75 };

export const ViewTaskDesktopChipTextStyle25 = (vars: Record<string, any>) => ({
  bgcolor: vars.priority?.bgColor,
  color: vars.priority?.color,
  fontWeight: 600,
});

export const ViewTaskDesktopBoxGridStyle26 = { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 2 };

export const ViewTaskDesktopBoxLayoutStyle27 = { display: "flex", alignItems: "center", gap: 1 };

export const ViewTaskDesktopTypographyTextStyle28 = { mt: 0.5, fontWeight: 600 };

export const ViewTaskDesktopBoxLayoutStyle29 = { display: "flex", alignItems: "center", gap: 1 };

export const ViewTaskDesktopTypographyTextStyle30 = { mt: 0.5, fontWeight: 600 };

export const ViewTaskDesktopTypographyTextStyle31 = {
  mt: 0.75,
  lineHeight: 1.65,
  color: "text.primary",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
} as const;

export const ViewTaskDesktopCardSurfaceStyle32 = {
  width: "100%",
  borderRadius: 3,
  height: "100%",
  minHeight: 0,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
} as const;

export const ViewTaskDesktopBoxSpacingStyle33 = { height: "100%", display: "flex", flexDirection: "column" };

export const ViewTaskDesktopTabsSpacingStyle34 = {
  minHeight: 54,
  px: 2,
  borderBottom: "1px solid",
  borderColor: "divider",
  "& .MuiTabs-indicator": { height: 3, borderRadius: "3px 3px 0 0" },
} as const;

export const ViewTaskDesktopBoxTextStyle35 = { display: "flex", justifyContent: "center", alignItems: "center", gap: 1, textAlign: "center" };

export const ViewTaskDesktopBoxSpacingStyle36 = { pr: 1 };

export const ViewTaskDesktopBoxSurfaceStyle37 = { bgcolor: "action.selected", color: "text.secondary", textAlign: "center", px: 0.75, py: 0.25, borderRadius: 1.5, fontSize: 11, fontWeight: 700 };

export const ViewTaskDesktopTabSurfaceStyle38 = {
  minHeight: 54,
  minWidth: 0,
  px: 2,
  py: 1,
  mr: 1,
  borderBottom: "2px solid transparent",
  borderRadius: 0,
  color: "text.secondary",
  textTransform: "none",
  "&:hover": { backgroundColor: "action.hover", borderRadius: 1.5 },
  "&.Mui-selected": {
    backgroundColor: "background.paper",
    borderColor: "primary.main",
    color: "text.primary",
    fontWeight: 700,
  },
} as const;

export const ViewTaskDesktopCardContentSizeStyle39 = { overflowY: "auto", flex: 1, px: 2.5, py: 2 };

export const ViewTaskDesktopBoxSpacingStyle40 = { minHeight: "100%" };
