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
import { useState, ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { Autocomplete, InputField, Radio } from "@scm-manager/ui-components";
import { BranchWP } from "./types/BranchWP";
import { useIndexLinks } from "@scm-manager/ui-api";
import { Link } from "@scm-manager/ui-types";
import { Button, Label, Select, Subtitle } from "@scm-manager/ui-core";
import { Option } from "@scm-manager/ui-types/src/Option";
import { AutocompleteObject } from "@scm-manager/ui-types/src/Autocomplete";

type Props = {
  readOnly: boolean;
  onAdd: (p: BranchWP) => void;
};

const defaultPermission: BranchWP = {
  name: "",
  type: "ALLOW",
  branch: "",
  group: false,
};

const useAutoCompleteLinks = () => {
  const links = useIndexLinks()?.autocomplete as Link[];
  return {
    groups: links?.find((l) => l.name === "groups"),
    users: links?.find((l) => l.name === "users"),
  };
};

const AddPermissionFormComponent: React.FC<Props> = ({ readOnly, onAdd }) => {
  const { t } = useTranslation("plugins");

  const [branchProtectionPermission, setBranchProtectionPermission] = useState<BranchWP>(defaultPermission);
  const [selectedValue, setSelectedValue] = useState<Option<AutocompleteObject> | undefined>(undefined);
  const links = useAutoCompleteLinks();

  const { branch, group, type } = branchProtectionPermission;

  const handleTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setBranchProtectionPermission((prev) => ({ ...prev, type: value }));
  };

  const selectName = (selection: Option<AutocompleteObject> | null) => {
    if (!selection) {
      setBranchProtectionPermission((prev) => ({ ...prev, name: "" }));
      setSelectedValue(undefined);
      return;
    }
    setBranchProtectionPermission((prev) => ({ ...prev, name: selection.value.id }));
    setSelectedValue(selection);
  };

  const handleBranchExpressionChange = (newBranch: string) => {
    setBranchProtectionPermission((prev) => ({ ...prev, branch: newBranch }));
  };

  const changePermissionScope = (isGroup: boolean) => {
    setBranchProtectionPermission((prev) => ({ ...prev, group: isGroup, name: "" }));
    setSelectedValue(undefined);
  };

  const handleAdd = () => {
    onAdd(branchProtectionPermission);
    setBranchProtectionPermission((prev) => ({
      ...defaultPermission,
      branch: prev.branch,
      type: prev.type,
      group: prev.group,
    }));
    setSelectedValue(undefined);
  };

  return (
    <>
      <hr />
      <Subtitle subtitle={t("scm-branchwp-plugin.addSubtitle")} />
      <div className="columns is-multiline">
        <div className="column is-full">
          <label className="label">{t("scm-branchwp-plugin.form.permissionType")}</label>
          <div className="field is-grouped">
            <div className="control">
              <Radio
                label={t("scm-branchwp-plugin.form.userPermission")}
                name="permission_scope"
                checked={!group}
                onChange={() => changePermissionScope(false)}
                disabled={readOnly}
              />
              <Radio
                label={t("scm-branchwp-plugin.form.groupPermission")}
                name="permission_scope"
                checked={group}
                onChange={() => changePermissionScope(true)}
                disabled={readOnly}
              />
            </div>
          </div>
        </div>
        <div className="column is-full">
          <InputField
            name="branch"
            placeholder={t("scm-branchwp-plugin.form.branch")}
            label={t("scm-branchwp-plugin.form.branch")}
            helpText={t("scm-branchwp-plugin.form.branchHelpText")}
            value={branch}
            onChange={handleBranchExpressionChange}
            disabled={readOnly}
          />
        </div>
      </div>
      <div className="columns">
        <div className="column is-align-items-flex-start">
          <Label>{t("scm-branchwp-plugin.form.permission")}</Label>
          <Select
            options={[
              { label: t("scm-branchwp-plugin.form.allow"), value: "ALLOW" },
              { label: t("scm-branchwp-plugin.form.deny"), value: "DENY" },
            ]}
            value={type}
            onChange={handleTypeChange}
            disabled={readOnly}
          />
        </div>
        <div className="column is-flex-grow-3">
          <Autocomplete
            type={group ? "group" : "user"}
            autocompleteLink={group ? links.groups?.href ?? "" : links.users?.href ?? ""}
            onSelect={selectName}
          />
        </div>
      </div>
      <div className="is-flex is-justify-content-flex-end">
        <Button
          className="is-flex is-align-self-flex-end"
          disabled={readOnly || !branch || !selectedValue?.label}
          onClick={handleAdd}
        >
          {t("scm-branchwp-plugin.form.add")}
        </Button>
      </div>
    </>
  );
};

export default AddPermissionFormComponent;
