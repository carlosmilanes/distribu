import {
  Separator as AriaSeparator,
  type SeparatorProps as AriaSeparatorProps,
} from "react-aria-components";
import { create, props as style, type StyleXStyles } from "stylex";
import { colors, fixedSizes } from "@/app/styles/vars.stylex";

/**
Thin horizontal line between groups of content. Renders an `<hr>`, or a `div` inside react-aria collections such as `Menu`.
*/
export function Separator({ styleProps, ...rest }: SeparatorProps) {
  return (
    <AriaSeparator
      {...rest}
      {...style(styles.separator, styleProps)}
    />
  );
}

type SeparatorProps = Omit<
  AriaSeparatorProps,
  "className" | "style" | "orientation"
> & {
  /** Applied over the default styles */
  styleProps?: StyleXStyles;
};

const styles = create({
  separator: {
    // size
    height: "1px",

    // box
    backgroundColor: colors.gray2,
    // hides the border that `<hr>` has by default
    borderWidth: 0,
    marginBlock: fixedSizes.s2,
    marginInline: fixedSizes.s1,
  },
});
