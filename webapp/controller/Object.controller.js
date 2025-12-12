sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {

    return Controller.extend("fiorisample.controller.Object", {

        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oModel = this.getOwnerComponent().getModel();

            this.oRouter.getRoute("Object").attachPatternMatched(this._loadData, this);
        },

        _loadData(oEvent) {
            let EmpId = oEvent.getParameter("arguments").EmpId;
            let sPath = "/EMPLOYEESet('" + EmpId + "')";

            this.getView().bindElement(sPath);
        },

        onSave() {
            let sPath = this.getView().getElementBinding().getPath();

            let oData = {
                EmpId: this.byId("oEmpId").getValue(),
                Name: this.byId("oName").getValue(),
                Dept: this.byId("oDept").getValue()
            };

            this.oModel.update(sPath, oData, {
                success: () => MessageToast.show("Saved"),
                error: () => MessageToast.show("Save Failed")
            });
        },

        onDelete() {
            let sPath = this.getView().getElementBinding().getPath();

            this.oModel.remove(sPath, {
                success: () => MessageToast.show("Deleted"),
                error: () => MessageToast.show("Delete Failed")
            });
        },

        onNavBack() {
            this.oRouter.navTo("List");
        }
    });
});
