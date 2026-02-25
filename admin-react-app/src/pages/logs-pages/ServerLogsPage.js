import React, { Component } from "react";
import { applySpec } from "ramda";
import { connect } from "react-redux";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { ProgressBar } from "primereact/progressbar";
import { Calendar } from "primereact/calendar";
import { MultiSelect } from "primereact/multiselect";
import { Slider } from "primereact/slider";
import { TriStateCheckbox } from "primereact/tristatecheckbox";
import { ToggleButton } from "primereact/togglebutton";

import { TabView, TabPanel } from "primereact/tabview";
import {
  errorLogsSelector,
  infoLogsSelector,
  warningLogsSelector,
} from "../../store/selectors";

class ServerLogsPage extends Component {
  constructor() {
    super();
    this.state = {
      activeIndex: 0,
    };
  }

  render() {
    const { infoLogs = [], warnLogs = [], errorLogs = [] } = this.props;

    return (
      <div style={{padding: '60px 0px 0px 60px' }}>
        <TabView
          activeIndex={this.state.activeIndex}
          onTabChange={(e) => this.setState({ activeIndex: e.index })}
        >
          <TabPanel header="Errors">
            <DataTable
              value={errorLogs}
              scrollable
              scrollHeight="1000px"
              scrollDirection="both"
              className="mt-3"
            >
              <Column
                field="runtimeClass"
                header="FileName"
                style={{ width: "20%" }}
                frozen
                alignFrozen="left"
              ></Column>
              <Column
                field="content"
                header="Log"
                style={{ flexBasis: "100%" }}
              ></Column>
              <Column
                field="timestamp"
                header="Time"
                frozen
                style={{ width: "25%" }}
                alignFrozen="right"
              ></Column>
            </DataTable>
          </TabPanel>
          <TabPanel header="Warnings">
            <DataTable
              value={warnLogs}
              scrollable
              scrollHeight="1000px"
              scrollDirection="both"
              className="mt-3"
            >
              <Column
                field="runtimeClass"
                header="FileName"
                style={{ width: "20%" }}
                frozen
                alignFrozen="left"
              ></Column>
              <Column
                field="content"
                header="Log"
                style={{ flexBasis: "100%" }}
              ></Column>
              <Column
                field="timestamp"
                header="Time"
                frozen
                style={{ width: "25%" }}
                alignFrozen="right"
              ></Column>
            </DataTable>
          </TabPanel>
          <TabPanel header="Info">
            <DataTable
              value={infoLogs}
              scrollable
              scrollHeight="1000px"
              scrollDirection="both"
              className="mt-3"
            >
              <Column
                field="runtimeClass"
                header="FileName"
                style={{ width: "20%" }}
                frozen
                alignFrozen="left"
              ></Column>
              <Column
                field="content"
                header="Log"
                style={{ flexBasis: "100%" }}
              ></Column>
              <Column
                field="timestamp"
                header="Time"
                frozen
                style={{ width: "25%" }}
                alignFrozen="right"
              ></Column>
            </DataTable>
          </TabPanel>
        </TabView>
      </div>
    );
  }
}

const mapStateToProps = applySpec({
  infoLogs: infoLogsSelector,
  warnLogs: warningLogsSelector,
  errorLogs: errorLogsSelector,
});

export default connect(mapStateToProps)(ServerLogsPage);
