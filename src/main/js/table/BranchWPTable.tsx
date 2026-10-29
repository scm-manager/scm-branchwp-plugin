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
import { useTranslation } from "react-i18next";
import { Notification } from "@scm-manager/ui-components";
import { Label } from "@scm-manager/ui-core";
import { BranchWP } from "../types/BranchWP";
import BranchWPRow from "./BranchWPRow";

type Props = {
  permissions: BranchWP[];
  onDelete: (p: BranchWP) => void;
};

const BranchWPTable: React.FC<Props> = ({ permissions, onDelete }) => {
  const { t } = useTranslation("plugins");

  if (permissions && permissions[0]) {
    const tableRows = permissions.map((branchWP, index) => (
      <BranchWPRow
        key={index}
        permission={branchWP}
        onDelete={(permission) => {
          onDelete(permission);
        }}
      />
    ));

    return (
      <table className="card-table table is-hoverable is-fullwidth">
        <thead>
          <tr>
            <th>
              <Label>{t("scm-branchwp-plugin.table.name")}</Label>
            </th>
            <th>{t("scm-branchwp-plugin.table.branch")}</th>
            <th>{t("scm-branchwp-plugin.table.permission")}</th>
            <th />
          </tr>
        </thead>
        <tbody>{tableRows}</tbody>
      </table>
    );
  }
  return <Notification type="info">{t("scm-branchwp-plugin.noPermissions")}</Notification>;
};

export default BranchWPTable;
