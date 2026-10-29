/*
 * Copyright (c) 2020 - present Cloudogu GmbH
 *
 * This program is free software: you can redistribute it and/or modify it under
 * the terms of the GNU Affero General Public License as published by the Free
 * Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more
 * details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see https://www.gnu.org/licenses/.
 */

import * as React from "react";
import { WithTranslation, withTranslation } from "react-i18next";
import { Checkbox } from "@scm-manager/ui-components";
import { Subtitle } from "@scm-manager/ui-core";
import { BranchWPs, BranchWP } from "./types/BranchWP";
import BranchWPTable from "./table/BranchWPTable";
import AddPermissionFormComponent from "./AddPermissionFormComponent";

type Props = WithTranslation & {
  initialConfiguration: BranchWPs;
  readOnly: boolean;
  onConfigurationChange: (p1: BranchWPs, p2: boolean) => void;
};

type State = BranchWPs & {};

class BranchWPsForm extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      ...props.initialConfiguration,
    };
  }

  isValid() {
    const { permissions } = this.state;
    let valid = true;
    permissions.map((branchWP) => {
      valid = valid && branchWP.name.trim() !== "" && branchWP.branch.trim() !== "" && branchWP.type.trim() !== "";
    });
    return valid;
  }

  updateBranchWPs(permissions) {
    this.setState(
      {
        permissions,
      },
      () => this.props.onConfigurationChange(this.state, this.isValid()),
    );
  }

  onDelete = (deletedBranchWP) => {
    const { permissions } = this.state;
    const index = permissions.indexOf(deletedBranchWP);
    permissions.splice(index, 1);
    this.updateBranchWPs(permissions);
  };

  userBranchPermissionAdded = (permission: BranchWP) => {
    this.setState(
      {
        ...this.state,
        permissions: [...this.state.permissions, permission],
      },
      () => {
        this.props.onConfigurationChange(this.state, this.isValid());
      },
    );
  };

  onChangeEnabled = (isEnabled) => {
    this.setState(
      {
        enabled: isEnabled,
      },
      () => {
        this.props.onConfigurationChange(this.state, this.isValid());
      },
    );
  };

  render() {
    const { enabled } = this.state;
    const { t, readOnly } = this.props;

    return (
      <>
        <Checkbox
          checked={enabled}
          onChange={this.onChangeEnabled}
          label={t("scm-branchwp-plugin.enable")}
          helpText={t("scm-branchwp-plugin.enableHelpText")}
        />
        {enabled ? (
          <>
            <hr />
            <Subtitle subtitle={t("scm-branchwp-plugin.editSubtitle")} />
            <BranchWPTable permissions={this.state.permissions} onDelete={this.onDelete} />
            <AddPermissionFormComponent onAdd={this.userBranchPermissionAdded} readOnly={readOnly} />
          </>
        ) : null}
      </>
    );
  }
}

export default withTranslation("plugins")(BranchWPsForm);
