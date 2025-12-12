sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
     "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
function (Controller,MessageToast,Filter,FilterOperator) {
    "use strict";

    return Controller.extend("fiorisample.controller.List", {
        onInit() {
            this.oModel = this.getOwnerComponent().getModel();
            var oModel1=this.getOwnerComponent().getModel();
            console.log(oModel1);
        },

        // FILTER SEARCH
       onSearch: function () {

            console.log("SEARCH TRIGGERED");

            var oTable = this.byId("empTable");
            var oBinding = oTable.getBinding("items");

            // Clear old filters
            oBinding.filter([]);

            var aFilters = [];

            var sEmpId = this.byId("fEmpId").getValue();
            var sName = this.byId("fName").getValue();

            // Create individual filters only if user entered value
            if (sEmpId) {
                aFilters.push(new Filter("EmpId", FilterOperator.EQ, sEmpId));
            }

            if (sName) {
                aFilters.push(new Filter("Name", FilterOperator.EQ, sName));
            }

            // Apply OR filter between fields
            if (aFilters.length > 0) {
                var oMasterFilter = new Filter({
                    filters: aFilters,
                    and: false      // OR condition
                });
                oBinding.filter(oMasterFilter);
            }
        },
   


        // NAVIGATION TO OBJECT PAGE
        onNavToObject(oEvent) {
            const sEmpId = oEvent.getSource().getBindingContext().getProperty("EmpId");
            this.getOwnerComponent().getRouter().navTo("Object", { EmpId: sEmpId });
        },

        // CREATE
        onCreate() {
            let oEntry = {
                EmpId: prompt("Enter EmpId"),
                Name: prompt("Enter Employee Name"),
                Dept: prompt("Enter Department")
            };

            this.oModel.create("/EMPLOYEESet", oEntry, {
                success: () => MessageToast.show("Created"),
                error: () => MessageToast.show("Create Failed")
            });
        },

        // UPDATE SELECTED ROW
        onUpdate() {
            let oSelected = this.byId("empTable").getSelectedItem();
            if (!oSelected) return MessageToast.show("Select a row");

            let oCtx = oSelected.getBindingContext();
            let sPath = oCtx.getPath();

            let updated = {
                Name: prompt("Enter new name", oCtx.getProperty("Name")),
                Dept: prompt("Enter new dept", oCtx.getProperty("Dept"))
            };

            this.oModel.update(sPath, updated, {
                success: () => MessageToast.show("Updated"),
                error: () => MessageToast.show("Update Failed")
            });
        },

        // DELETE
        onDelete(oEvent) {
            let sPath = oEvent.getSource().getBindingContext().getPath();

            this.oModel.remove(sPath, {
                success: () => MessageToast.show("Deleted"),
                error: () => MessageToast.show("Delete Failed")
            });
        }

    });
});



