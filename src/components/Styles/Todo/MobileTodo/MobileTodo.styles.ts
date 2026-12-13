export const MobileTodoMenuSurfaceStyle1 = {
  marginTop: 5,
  borderRadius: 20
} as const;

export const MobileTodoMenuItemTextStyle2 = { display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 14 };

export const MobileTodoBoxLayoutStyle3 = { flexGrow: 1 };

export const MobileTodoMenuSurfaceStyle4 = {
  marginTop: 5,
  borderRadius: 20,
  marginLeft: 20
} as const;

export const MobileTodoMenuItemTextStyle5 = { textAlign: 'left', fontSize: 14 };

export const MobileTodoPriorityBadge = (vars: Record<string, any>) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 0.6,
  px: 1,
  py: 0.65,
  borderRadius: 1.5,
  bgcolor: vars.priority?.bgColor ?? "action.hover",
  color: vars.priority?.color ?? "text.secondary",
});

export const MobileTodoStatusBadge = (vars: Record<string, any>) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 0.6,
  px: 1,
  py: 0.65,
  border: "1px solid",
  borderColor: vars.status?.color ?? "divider",
  borderRadius: 1.5,
  bgcolor: vars.status?.bgColor ?? "action.hover",
  color: vars.status?.color ?? "text.secondary",
});

export const MobileTodoBadgeLabel = {
  fontSize: 11,
  fontWeight: 700,
  lineHeight: 1,
};

export const MobileTodoTypographyTextStyle11 = {
  display: "block",
  color: "text.primary",
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 1.35,
  overflowWrap: "anywhere",
  textDecoration: "none",
  "&:hover": { color: "primary.main" },
};

export const MobileTodoTypographyTextStyle12 = {
  display: "block",
  color: "text.primary",
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 1.35,
  overflowWrap: "anywhere",
};

export const MobileTodoTypographyTextStyle13 = { color: "text.primary", paddingTop: 1 };

export const MobileTodoBoxLayoutStyle14 = { display: "flex", alignItems: 'center', gap: 0.5 };

export const MobileTodoimgContainerStyle15 = (vars: Record<string, any>) => ({
  filter: vars.getIconFilter(),
  transition: 'filter 0.2s ease-in-out'
});

export const MobileTodoTypographyTextStyle16 = { color: '#CA0061' };

export const MobileTodoCircleTextStyle17 = { fontSize: 5 };

export const MobileTodoBoxLayoutStyle18 = { display: "flex", alignItems: 'center', gap: 0.5 };

export const MobileTodoimgContainerStyle19 = (vars: Record<string, any>) => ({
  filter: vars.getIconFilter(),
  transition: 'filter 0.2s ease-in-out'
});

export const MobileTodoTypographyTextStyle20 = { color: '#009292' };

export const MobileTodoCircleTextStyle21 = { fontSize: 5 };

export const MobileTodoBoxLayoutStyle22 = { display: "flex", alignItems: 'center', gap: 0.5 };

export const MobileTodoimgContainerStyle23 = (vars: Record<string, any>) => ({
  filter: vars.getIconFilter(),
  transition: 'filter 0.2s ease-in-out'
});

export const MobileTodoTypographyTextStyle24 = { color: '#009292' };

export const MobileTodoBoxLayoutStyle25 = { display: "flex", alignItems: 'center', gap: 0.5 };

export const MobileTodoTypographyTextStyle26 = { color: "text.primary" };

export const MobileTodoAppBarSurfaceStyle27 = {
  top: 0,
  borderBottom: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  backdropFilter: "blur(12px)",
} as const;

export const MobileTodoToolbarSizeStyle28 = { minHeight: 64, gap: 1 };

export const MobileTodoTypographyTextStyle29 = { fontWeight: 750, mr: "auto" };

export const MobileTodoIconButtonSurfaceStyle30 = { border: "1px solid", borderColor: "divider", borderRadius: 2 };

export const MobileTodoIconButtonSurfaceStyle31 = (vars: Record<string, any>) => ({
  border: "1px solid",
  borderColor:
    vars.selectedSortOption.sortTitle !== "none" ? "primary.main" : "divider",
  borderRadius: 2,
  bgcolor:
    vars.selectedSortOption.sortTitle !== "none" ? "action.selected" : "background.paper",
  color:
    vars.selectedSortOption.sortTitle !== "none" ? "primary.main" : "text.secondary",
  "&:hover": {
    bgcolor:
      vars.selectedSortOption.sortTitle !== "none" ? "primary.100" : "action.hover",
  },
});

export const MobileTodoBadgeSpacingStyle32 = {
  "& .MuiBadge-badge": {
    bgcolor: "primary.main",
  },
} as const;

export const MobileTodoBoxLayoutStyle33 = {
  display: "flex",
  gap: 1,
  px: 2,
  pb: 1.25,
  overflowX: "auto",
} as const;

export const MobileTodoBoxSpacingStyle34 = (vars: Record<string, any>) => ({
  px: 2,
  pt: vars.filteredPriorityItems || vars.filteredStatusItems ? 13 : 10,
  pb: 12,
});

export const MobileTodoBoxSizeStyle35 = {
  width: "100%",
  minHeight: "50dvh",
  boxSizing: "border-box",
  pt: "64px",
  px: 2,
  display: "flex",
  alignItems: "center",
} as const;

export const MobileTodoBoxTextStyle36 = {
  minHeight: "55vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  px: 3,
  textAlign: "center",
} as const;

export const MobileTodoBoxSurfaceStyle37 = {
  width: 64,
  height: 64,
  mb: 2,
  display: "grid",
  placeItems: "center",
  borderRadius: 3,
  bgcolor: "action.hover",
  color: "text.secondary",
} as const;

export const MobileTodoCircleTextStyle38 = { fontSize: 18 };

export const MobileTodoTypographyTextStyle39 = { fontWeight: 700 };

export const MobileTodoTypographySpacingStyle40 = { mt: 0.5 };

export const MobileTodoBoxLayoutStyle41 = { display: "flex", flexDirection: "column", gap: 1.5 };

export const MobileTodoBoxSurfaceStyle42 = (vars: Record<string, any>) => ({
  p: 2,
  border: "1px solid",
  borderColor: vars.isSelected ? "primary.main" : "divider",
  borderLeft: "4px solid",
  borderLeftColor: vars.isSelected
    ? "primary.main"
    : vars.priority === "critical"
      ? "error.main"
      : vars.priority === "high"
        ? "warning.main"
        : vars.priority === "low"
          ? "info.main"
          : "divider",
  borderRadius: 3.5,
  bgcolor: vars.isSelected ? "action.selected" : "background.paper",
  boxShadow: "0 4px 16px rgba(15, 23, 42, 0.045)",
  transition: "border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
});

export const MobileTodoTaskCardHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 1,
  mb: 1.5,
};

export const MobileTodoTaskBadges = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 0.75,
  minWidth: 0,
};

export const MobileTodoTaskTitleContainer = { minWidth: 0 };

export const MobileTodoTaskFooter = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  gap: 0.9,
  mt: 1.75,
  pt: 1.5,
  borderTop: "1px solid",
  borderColor: "divider",
};

export const MobileTodoTaskMetadata = {
  display: "flex",
  alignItems: "center",
  gap: 0.65,
  px: 1,
  py: 0.6,
  borderRadius: 1.5,
  bgcolor: "action.hover",
  color: "text.secondary",
  whiteSpace: "nowrap",
};

export const MobileTodoTaskMetadataText = { fontWeight: 600 };

export const MobileTodoTaskFooterMetadata = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  flexWrap: "wrap",
  gap: 0.75,
};

export const MobileTodoTaskDueDate = {
  display: "flex",
  alignItems: "center",
  minHeight: 30,
};

export const MobileTodoOverdueDateRow = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 0.75,
};

export const MobileTodoOverdueBadge = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.5,
  px: 1,
  py: 0.6,
  borderRadius: 10,
  bgcolor: "error.main",
  color: "error.contrastText",
};

export const MobileTodoOverdueBadgeText = { fontWeight: 700 };

export const MobileTodoOverdueDateText = {
  color: "error.main",
  fontWeight: 600,
};

export const MobileTodoTaskCheckbox = {
  p: 0.5,
  mr: -0.5,
  flexShrink: 0,
};

export const MobileTodoBoxLayoutStyle43 = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 1,
} as const;

export const MobileTodoBoxSizeStyle44 = { minWidth: 0, flex: 1 };

export const MobileTodoBoxLayoutStyle45 = { display: "flex", alignItems: "center", gap: 1.25, mb: 1 };

export const MobileTodoBoxLayoutStyle46 = { display: "flex", alignItems: "center" };

export const MobileTodoBoxSizeStyle47 = { minWidth: 0 };

export const MobileTodoBoxSpacingStyle48 = { "& .MuiTypography-root": { fontSize: 15 } };

export const MobileTodoBoxSpacingStyle49 = { mt: 1 };

export const MobileTodoCheckboxSpacingStyle50 = { p: 0.5, mt: -0.5 };

export const MobileTodoIconButtonSurfaceStyle51 = (vars: Record<string, any>) => ({
  borderRadius: 2,
  color: vars.ids.length ? "error.main" : "text.disabled",
});

export const MobileTodoIconButtonTextStyle52 = {
  width: 44,
  height: 44,
  bgcolor: "primary.main",
  color: "primary.contrastText",
  "&:hover": { bgcolor: "primary.dark" },
} as const;

export const MobileTodoPage = {
  minHeight: "100dvh",
  px: 2,
  pt: "calc(16px + env(safe-area-inset-top))",
  pb: "calc(112px + env(safe-area-inset-bottom))",
  bgcolor: "background.default",
};

export const MobileTodoHeader = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 1.5,
  mb: 2.5,
};

export const MobileTodoHeaderCopy = { minWidth: 0 };

export const MobileTodoHeaderEyebrow = {
  display: "block",
  mb: 0.5,
  color: "primary.main",
  fontWeight: 700,
  letterSpacing: 1.1,
};

export const MobileTodoPageTitle = {
  fontWeight: 750,
  letterSpacing: -0.6,
  lineHeight: 1.1,
};

export const MobileTodoDateLine = {
  display: "block",
  mt: 0.75,
  color: "text.secondary",
};

export const MobileTodoHeaderActions = {
  display: "flex",
  gap: 0.75,
  pt: 0.5,
};

export const MobileTodoHeaderActionButton = (vars: Record<string, any>) => ({
  width: 42,
  height: 42,
  border: "1px solid",
  borderColor: vars.active ? "primary.main" : "divider",
  borderRadius: 2.5,
  bgcolor: vars.active ? "action.selected" : "background.paper",
  color: vars.active ? "primary.main" : "text.primary",
});

export const MobileTodoSummaryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 1,
  mb: 3,
};

export const MobileTodoSummaryCard = {
  minWidth: 0,
  p: 1.25,
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2.5,
  bgcolor: "background.paper",
};

export const MobileTodoSummaryValue = {
  display: "block",
  fontSize: 20,
  fontWeight: 700,
  lineHeight: 1.15,
};

export const MobileTodoSummaryLabel = {
  display: "block",
  mt: 0.5,
  color: "text.secondary",
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: 0.3,
  whiteSpace: "nowrap",
};

export const MobileTodoSectionHeader = {
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: 1,
  mb: 1.25,
};

export const MobileTodoSectionTitle = { fontWeight: 700 };

export const MobileTodoActiveFilters = {
  display: "flex",
  gap: 0.75,
  mb: 1.75,
  overflowX: "auto",
  "& .MuiChip-root": { bgcolor: "action.hover" },
};
