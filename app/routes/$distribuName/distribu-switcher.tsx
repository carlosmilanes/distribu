import { useState } from "react";
import { useNavigate } from "react-router";
import { Menu, MenuItem, Separator } from "react-aria-components";
import { PrimaryText } from "@/app/components/text/primary-text";
import { Button } from "@/app/components/core/button";
import { TextButton } from "@/app/components/buttons/text-button";
import { CloseButton } from "@/app/components/buttons/close-button";
import { AddIcon, ChevronDownIcon, SwitchIcon } from "@/app/components/icons";
import { DistribuCreationForm } from "@/app/components/distribu-creation-form";
import {
  elevation,
  glassReflection,
  reactiveElevation,
} from "@/app/styles/elevations";
import { glass } from "@/app/styles/materials";
import { motion } from "motion/react";
import { create, props as style } from "stylex";
import { useDismiss } from "@/app/hooks/event-listeners/use-dismiss";
import { useMorph, type MorphProps } from "@/app/motion/use-morph";
import {
  borderRadius,
  colors,
  dynamicSizes,
  fixedSizes,
  fontSizes,
  zIndices,
} from "@/app/styles/vars.stylex";

/**
Dropdown anchored on a pill button showing the current distribu's name and a caret. Always offers "New distribu", plus an entry for each other existing distribu to switch to.

The button, the menu and the creation form swap places and morph into each other (see `useMorph`), so the menu grows from the button to wrap the options while the name and caret stay in place. Picking "New distribu" morphs the menu into the form. Opens on release.

Fixed to the top-left corner, out of the page flow, so the open menu overlays the content instead of pushing it down.
*/
export function DistribuSwitcher({
  distribuName,
  otherDistribus,
}: DistribuSwitcherProps) {
  const morph = useMorph();
  const { view, handleOpenMenu, handleOpenForm, handleClose } =
    useSwitcherView(distribuName);

  return (
    <div {...style(styles.switcher)}>
      {view === "button" && (
        <SwitchButton
          {...morph}
          distribuName={distribuName}
          onPress={handleOpenMenu}
        />
      )}
      {view === "menu" && (
        <SwitchMenu
          {...morph}
          distribuName={distribuName}
          otherDistribus={otherDistribus}
          onClose={handleClose}
          onNewDistribu={handleOpenForm}
        />
      )}
      {view === "form" && (
        <NewDistribuForm
          {...morph}
          onClose={handleClose}
        />
      )}
    </div>
  );
}

/**
Tracks which of the button, menu and form is shown. Returns the view plus handlers to move between them.

Falls back to the button whenever the current distribu changes, so the form closes once the new distribu is created and opened.
*/
function useSwitcherView(distribuName: string) {
  const [view, setView] = useState<SwitcherView>("button");
  const [shownDistribuName, setShownDistribuName] = useState(distribuName);

  // adjusting state while rendering, instead of in an effect, avoids a frame with the stale view
  if (shownDistribuName !== distribuName) {
    setShownDistribuName(distribuName);
    setView("button");
  }

  return {
    view,
    handleOpenMenu: () => setView("menu"),
    handleOpenForm: () => setView("form"),
    handleClose: () => setView("button"),
  };
}

/**
Pill button showing the current distribu's name and a caret. Pressing it opens the menu.

It carries the morph props, so it morphs into the menu.
*/
function SwitchButton({ distribuName, onPress, ...morph }: SwitchButtonProps) {
  return (
    <MotionTextButton
      {...morph}
      aria-label={`Switch distribu, currently ${distribuName}`}
      styleProps={[
        reactiveElevation.medium,
        glass.regular,
        glassReflection.regular,
        styles.switchButton,
      ]}
      onPress={onPress}
    >
      <ButtonContent distribuName={distribuName} />
    </MotionTextButton>
  );
}

const MotionTextButton = motion.create(TextButton);

/**
Menu the switch button morphs into, with a close button on top and the options below. Also closes on outside press, Escape, or after picking an option.
*/
function SwitchMenu({
  distribuName,
  otherDistribus,
  onClose,
  onNewDistribu,
  ...morph
}: SwitchMenuProps) {
  const navigate = useNavigate();
  const ref = useDismiss<HTMLDivElement>(onClose);

  return (
    <motion.div
      {...morph}
      ref={ref}
      {...style(
        elevation.medium,
        glass.regular,
        glassReflection.regular,
        styles.menuContainer,
      )}
    >
      <MenuCloseButton
        distribuName={distribuName}
        onPress={onClose}
      />
      <MotionMenu
        layout="position"
        autoFocus
        aria-label="Distribus"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.2 }}
        {...style(styles.menu)}
      >
        <MenuItem
          onAction={() => {
            onClose();
            onNewDistribu();
          }}
          className={itemClassName}
        >
          <AddIcon {...style(styles.itemIcon)} />
          New distribu
        </MenuItem>
        {otherDistribus.length > 0 && (
          <Separator {...style(styles.separator)} />
        )}
        {otherDistribus.map((distribu) => (
          <MenuItem
            key={distribu.slug}
            onAction={() => {
              onClose();
              navigate(`/${distribu.slug}`);
            }}
            className={itemClassName}
          >
            <SwitchIcon {...style(styles.itemIcon)} />
            {distribu.name}
          </MenuItem>
        ))}
      </MotionMenu>
    </motion.div>
  );
}

const MotionMenu = motion.create(Menu);

/**
Plain button on top of the menu, showing the same name and caret as the switch button. Pressing it closes the menu.
*/
function MenuCloseButton({ distribuName, onPress }: MenuCloseButtonProps) {
  return (
    <Button
      aria-label="Close menu"
      onPress={onPress}
    >
      <ButtonContent distribuName={distribuName} />
    </Button>
  );
}

/**
Distribu name and caret, with the padding of the button. Shared by the switch button and the menu's close button, so all show them identically.

It's a layout element (`layout="position"`) so Motion cancels the scaling of the morphing button or container on it. Otherwise it would be stretched and shrunk with them.
*/
function ButtonContent({ distribuName }: SwitchButtonContentProps) {
  return (
    <motion.span
      layout="position"
      {...style(styles.button)}
    >
      <PrimaryText>{distribuName}</PrimaryText>
      <ChevronDownIcon {...style(styles.chevron)} />
    </motion.span>
  );
}

/**
Class name for a menu item, highlighted while hovered or focused with the keyboard, and darker while pressed.

It doesn't use `isFocused`, because react-aria focuses an item on hover and keeps it focused after the pointer leaves.
*/
function itemClassName({
  isHovered,
  isFocusVisible,
  isPressed,
}: ItemRenderState) {
  return (
    style(
      styles.item,
      (isHovered || isFocusVisible) && styles.itemFocused,
      isPressed && styles.itemPressed,
    ).className ?? ""
  );
}

/**
Form the menu morphs into when "New distribu" is picked, with a close button in the corner. Also closes on outside press or Escape.
*/
function NewDistribuForm({ onClose, ...morph }: NewDistribuFormProps) {
  const ref = useDismiss<HTMLDivElement>(onClose);

  return (
    <motion.div
      {...morph}
      ref={ref}
      role="dialog"
      aria-label="New distribu"
      {...style(
        elevation.medium,
        glass.regular,
        glassReflection.regular,
        styles.formContainer,
      )}
    >
      <CloseButton onPress={onClose} />
      <motion.div
        layout="position"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.2 }}
      >
        <DistribuCreationForm />
      </motion.div>
    </motion.div>
  );
}

type DistribuSwitcherProps = {
  distribuName: string;
  otherDistribus: OtherDistribu[];
};

export type OtherDistribu = {
  name: string;
  slug: string;
};

type ItemRenderState = {
  isHovered: boolean;
  isFocusVisible: boolean;
  isPressed: boolean;
};

/** Which of the three morphing components is shown */
type SwitcherView = "button" | "menu" | "form";

type SwitchButtonProps = MorphProps & {
  distribuName: string;
  /** Fires on release, to open the menu */
  onPress: () => void;
};

type SwitchButtonContentProps = {
  distribuName: string;
};

type SwitchMenuProps = MorphProps & {
  distribuName: string;
  otherDistribus: OtherDistribu[];
  /** Fires on outside press, Escape, or after picking an option */
  onClose: () => void;
  /** Fires when "New distribu" is picked */
  onNewDistribu: () => void;
};

type NewDistribuFormProps = MorphProps & {
  /** Fires on the close button, outside press or Escape */
  onClose: () => void;
};

type MenuCloseButtonProps = {
  distribuName: string;
  /** Fires on release, to close the menu */
  onPress: () => void;
};

const menuIconSize = fixedSizes.m1;

const styles = create({
  switcher: {
    // layout
    position: "fixed",
    top: fixedSizes.s2,
    left: fixedSizes.s4,
    zIndex: zIndices.elevated,
  },
  menuContainer: {
    // box
    borderRadius: borderRadius.l,
  },
  formContainer: {
    // box
    paddingBlock: dynamicSizes.m1,
    paddingInline: dynamicSizes.m3,
    borderRadius: borderRadius.l,

    // layout
    // positioned so the absolutely placed close button is anchored to the box
    position: "relative",
  },
  menu: {
    // box
    padding: fixedSizes.s1,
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
    borderRadius: borderRadius.l,
    outline: "none",
    cursor: "pointer",

    // layout
    display: "flex",
    alignItems: "center",
    gap: fixedSizes.s2,

    // effects
    transition: "background-color 0.2s ease",
  },
  itemFocused: {
    // box
    backgroundColor: colors.glassHover,
  },
  itemPressed: {
    // box
    backgroundColor: colors.glassPressed,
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
  button: {
    // content
    lineHeight: 1,

    // box
    paddingBlock: fixedSizes.s2,
    paddingInline: fixedSizes.s4,

    // layout
    display: "flex",
    alignItems: "center",
    gap: dynamicSizes.s2,
  },
  switchButton: {
    // box
    borderRadius: borderRadius.full,
  },
  chevron: {
    // size
    width: fixedSizes.s4,
    height: fixedSizes.s4,

    // content
    color: colors.text,
    strokeWidth: 2.5,
  },
});
