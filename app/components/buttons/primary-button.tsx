import { type ButtonProps } from '@/app/components/core/button';
import { TextButton } from './text-button';
import { create } from 'stylex';
import { lightReflections } from '@/app/styles/materials';
import {
  colors,
  dynamicSizes,
  fixedColors,
  fontWeights,
} from '@/app/styles/vars.stylex';

export function PrimaryButton({
  children,
  styleProps,
  ...otherProps
}: ButtonProps) {
  return (
    <TextButton
      styleProps={[
        lightReflections.primary,
        styles.button,
        styleProps,
      ]}
      autoFocus
      {...otherProps}
    >
      {children}
    </TextButton>
  );
}

const styles = create({
  button: {
    backgroundColor: colors.primary,
    color: fixedColors.white,
    fontWeight: fontWeights.medium,
    padding: `${dynamicSizes.s4} ${dynamicSizes.m2}`,
  },
});
