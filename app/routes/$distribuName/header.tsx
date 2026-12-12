import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
  Separator,
} from "react-aria-components";
import { PrimaryText } from "@/app/components/text/primary-text";
import { Button } from "@/app/components/core/button";
import { Modal } from "@/app/components/core/modal";
import {
  AddIcon,
  SettingsIcon,
  SwitchIcon,
} from "@/app/components/icons";
import { DistribuCreationForm } from "@/app/components/distribu-creation-form";
import { elevation } from "@/app/styles/elevations.stylex";
import { glass } from "@/app/styles/materials.stylex";
import { create, props as style } from "stylex";
import {
  borderRadius,
  colors,
  fixedSizes,
  fontSizes,
  zIndices,
} from "@/app/styles/vars.stylex";

/**
Sticky top bar with the distribu switcher and the settings button.
*/
export function Header({ distribuName, otherDistribus }: Props) {
  return (
    <div {...style(styles.header)}>
      <DistribuSwitcher
        distribuName={distribuName}
        otherDistribus={otherDistribus}
      />
      <DistribuSettings />
    </div>
  );
}

/**
Dropdown anchored on the current distribu's name. Always offers "Add distribu", plus an entry for each other existing distribu to switch to.

The popover stays within the viewport: it flips and shifts as needed.
*/
function DistribuSwitcher({ distribuName, otherDistribus }: Props) {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);

  return (
    <>
      <MenuTrigger>
        <Button aria-label={`Switch distribu, currently ${distribuName}`}>
          <PrimaryText>{distribuName}</PrimaryText>
        </Button>
        <Popover
          placement="bottom start"
          offset={4}
          {...style(elevation.high, glass.regular, styles.popover)}
        >
          <Menu
            aria-label="Distribus"
            {...style(styles.menu)}
          >
            <MenuItem
              onAction={() => setIsCreating(true)}
              className={itemClassName}
            >
              <AddIcon {...style(styles.itemIcon)} />
              Add distribu
            </MenuItem>
            {otherDistribus.length > 0 && (
              <Separator {...style(styles.separator)} />
            )}
            {otherDistribus.map((distribu) => (
              <MenuItem
                key={distribu.slug}
                onAction={() => navigate(`/${distribu.slug}`)}
                className={itemClassName}
              >
                <SwitchIcon {...style(styles.itemIcon)} />
                {distribu.name}
              </MenuItem>
            ))}
          </Menu>
        </Popover>
      </MenuTrigger>
      <Modal
        isOpen={isCreating}
        onOpenChange={setIsCreating}
        withCloseButton
      >
        <DistribuCreationForm />
      </Modal>
    </>
  );
}

/**
Class name for a menu item, highlighted while focused or hovered.
*/
function itemClassName({ isFocused }: { isFocused: boolean }) {
  return style(styles.item, isFocused && styles.itemFocused).className ?? "";
}

function DistribuSettings() {
  return (
    <Button styleProps={styles.settingsButton}>
      <SettingsIcon {...style(styles.settingsIcon)} />
    </Button>
  );
}

type Props = {
  distribuName: string;
  otherDistribus: OtherDistribu[];
};

type OtherDistribu = {
  name: string;
  slug: string;
};

const iconSize = fixedSizes.m2;
const menuIconSize = fixedSizes.m1;

const styles = create({
  header: {
    // box
    padding: fixedSizes.s4,
    backgroundImage: `linear-gradient(to bottom, ${colors.background} 60%, transparent)`,

    // layout
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: zIndices.elevated,
  },
  popover: {
    // size
    // Keeps long names inside the viewport
    maxWidth: "90vw",

    // box
    padding: fixedSizes.s1,
    borderRadius: borderRadius.m,
    overflow: "auto",
  },
  menu: {
    // box
    outline: "none",

    // layout
    display: "flex",
    flexDirection: "column",
  },
  item: {
    // content
    color: colors.text,
    fontSize: fontSizes.s,
    whiteSpace: "nowrap",

    // box
    padding: fixedSizes.s2,
    borderRadius: borderRadius.s,
    outline: "none",
    cursor: "pointer",

    // layout
    display: "flex",
    alignItems: "center",
    gap: fixedSizes.s2,
  },
  itemFocused: {
    // box
    backgroundColor: colors.glassHover,
  },
  itemIcon: {
    // size
    width: menuIconSize,
    height: menuIconSize,

    // layout
    flexShrink: 0,
  },
  separator: {
    // size
    height: "0.5px",

    // box
    backgroundColor: colors.gray2,
    borderWidth: 0,
    marginBlock: fixedSizes.s1,
  },
  settingsButton: {
    // content
    color: colors.gray,

    // box
    padding: fixedSizes.s2,
  },
  settingsIcon: {
    // size
    width: iconSize,
    height: iconSize,
  },
});
