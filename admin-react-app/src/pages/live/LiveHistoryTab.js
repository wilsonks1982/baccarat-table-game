import React, {Component} from 'react';
import {connect} from 'react-redux'; 
import { applySpec } from 'ramda';
import classNames from "classnames";

import {DataTable} from 'primereact/datatable';
import {Column} from 'primereact/column'
import { Button } from 'primereact/button';

class LiveHistoryTab extends Component {

    constructor() {
        super();
        this.exportCSV = this.exportCSV.bind(this);
        this.exportPdf = this.exportPdf.bind(this);

        this.cols = [
            { field: 'MessageType', header: 'Transaction' },
            { field: 'playerIp', header: 'Player' },
            { field: 'amount', header: 'Amount' },
            { field: 'oldBalance', header: 'Before' },
            { field: 'newBalance', header: 'After' },
            { field: 'timestamp', header: 'Date Timestamp' },
        ];

        this.exportColumns = this.cols.map(col => ({ title: col.header, dataKey: col.field }));
    }
    
    exportCSV() {
        this.dt.exportCSV({ selectionOnly: false });
    }

    exportPdf() {
        import('jspdf').then(jsPDF => {
            import('jspdf-autotable').then(() => {
                const doc = new jsPDF.default(0, 0);
                doc.autoTable(this.exportColumns, this.props.transactions);
                doc.save('transactions.pdf');
            })
        })
    }



    
    render() {
        var header = <div style={{ textAlign: 'left' }}>
                <Button type="button" iconPos="left" label="CSV" onClick={this.exportCSV}></Button>
                <Button type="button" iconPos="left" label="PDF" onClick={this.exportPdf}></Button>
            </div>;

        return (
            <div className="p-grid">
                <div className="col-12 md:col-12 lg:col-12">
                    <div className="card card-w-title players-basic-datatable">
                        <DataTable className="p-players-basic-datatable" 
                            ref={(el) => { this.dt = el; }} 
                            value={this.props.transactions}
                            responsive={true}
                            dataKey="playerIp"
                            paginator={true}
                            rows={10}
                            emptyMessage="No Transactions Found..."
                            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
                            paginatorTemplate="CurrentPageReport  FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                            rowsPerPageOptions={[5,8,10]}
                            header={header}
                            >
                            <Column field="roundId" header="Round" style={{width:'10%'}}  sortable={true} />
                            <Column field="MessageType" header="Transaction" style={{width:'15%'}}  sortable={true} />
                            <Column field="playerIp" header="Seat" style={{width:'5%'}}  sortable={true} filter filterMatchMode='contains'/>
                            <Column field="amount" header="Amount" style={{width:'10%'}}   sortable  />
                            <Column field="oldBalance" header="Before" style={{width:'10%'}}  />
                            <Column field="newBalance" header="After" style={{width:'10%'}}  />
                            <Column field="rake" header="Rake" style={{width:'10%'}}  />
                            
                            <Column field="timestamp" header="Date Timestamp" style={{width:'20%'}} sortable={true} />
                        </DataTable>
                        
                    </div>
                </div>
                
                

            </div>
        );
    }
}

const mapStateToProps = applySpec({});

export default connect(mapStateToProps)(LiveHistoryTab);
