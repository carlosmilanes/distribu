import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Heading } from '@/app/components/text/heading';
import { Button } from '@/app/components/core/button';
import { Entity } from '@/app/components/core/entity';
import { Modal } from '@/app/components/core/modal';
import {
  AddIcon,
  ChevronDownIcon,
  SettingsIcon,
  SwitchIcon,
} from '@/app/components/icons';
import { DistribuCreationForm } from '@/app/components/distribu-creation-form';
import { Option } from '@/app/components/options/option';
import { OptionsModal } from '@/app/components/options/options-modal';
import { OptionsSeparator } from '@/app/components/options/options-separator';
import {
  OptionsProvider,
  useOptionsContext,
} from '@/app/components/options/options-provider';
import { create, props as style } from 'stylex';
import { colors, fixedSizes, zIndices } from '@/app/styles/vars.stylex';

export function DistribuHeader({ distribuName, otherDistribus }: Props) {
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
*/
function DistribuSwitcher({ distribuName, otherDistribus }: Props) {
  const [isCreating, setIsCreating] = useState(false);

  function SwitcherOptionsModal() {
    return (
      <OptionsModal>
        <Option
          IconComponent={AddIcon}
          label="Add distribu"
          onSelect={() => setIsCreating(true)}
        />
        {otherDistribus.length > 0 && <OptionsSeparator />}
        {otherDistribus.map((distribu) => (
          <SwitchToDistribuOption
            key={distribu.slug}
            distribu={distribu}
          />
        ))}
      </OptionsModal>
    );
  }

  return (
    <>
      <OptionsProvider OptionsModal={SwitcherOptionsModal}>
        <SwitcherTrigger distribuName={distribuName} />
      </OptionsProvider>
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

function SwitcherTrigger({ distribuName }: { distribuName: string }) {
  const { contentRef, optionsRevealed, setOptionsRevealed } =
    useOptionsContext();

  return (
    <Entity
      ref={contentRef}
      onPress={() => setOptionsRevealed(true)}
      aria-label={`Switch distribu, currently ${distribuName}`}
      aria-haspopup="true"
      aria-expanded={optionsRevealed}
      styleProps={styles.trigger}
    >
      <Heading styleProps={styles.heading}>{distribuName}</Heading>
      <ChevronDownIcon {...style(styles.chevron)} />
    </Entity>
  );
}

function SwitchToDistribuOption({ distribu }: { distribu: OtherDistribu }) {
  const navigate = useNavigate();

  return (
    <Option
      IconComponent={SwitchIcon}
      label={distribu.name}
      onSelect={() => navigate(`/${distribu.slug}`)}
    />
  );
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

const styles = create({
  header: {
    position: 'sticky',
    top: 0,
    padding: fixedSizes.s4,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: zIndices.elevated,
    backgroundImage: `linear-gradient(to bottom, ${colors.background} 60%, transparent)`,
  },
  trigger: {
    display: 'flex',
    alignItems: 'center',
    gap: fixedSizes.s2,
  },
  heading: {
    marginBottom: 0,
  },
  chevron: {
    width: iconSize,
    height: iconSize,
    color: colors.gray,
  },
  settingsButton: {
    color: colors.gray,
    padding: fixedSizes.s2,
  },
  settingsIcon: {
    width: iconSize,
    height: iconSize,
  },
});
