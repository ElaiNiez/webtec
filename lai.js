
 
    const today = new Date().toISOString().split("T")[0];
    const startDateInput = document.getElementById("startDate");
    const endDateInput = document.getElementById("endDate");

    startDateInput.setAttribute("max", today); // past or today
    endDateInput.setAttribute("min", today); // today or future

    function formatDate(inputDate) {
      if (!inputDate) return "";
      const date = new Date(inputDate);
      return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    }

    function clearErrors() {
      ["errName","errPosition","errDepartment","errStartDate","errEndDate"].forEach(id=>{
        document.getElementById(id).style.display="none";
      });
    }

    function generateCOE() {
      clearErrors();

      const name = document.getElementById("empName").value.trim();
      const position = document.getElementById("position").value;
      const department = document.getElementById("department").value;
      const startDate = document.getElementById("startDate").value;
      const endDate = document.getElementById("endDate").value;

      let hasError = false;


      if (!name) {
        document.getElementById("errName").innerText = "⚠ Employee name is required.";
        document.getElementById("errName").style.display = "block";
        hasError = true;
      }

      if (!position) {
        document.getElementById("errPosition").innerText = "⚠ Please select a position.";
        document.getElementById("errPosition").style.display = "block";
        hasError = true;
      }

      if (!department) {
        document.getElementById("errDepartment").innerText = "⚠ Please select a department.";
        document.getElementById("errDepartment").style.display = "block";
        hasError = true;
      }

      if (!startDate) {
        document.getElementById("errStartDate").innerText = "⚠ Start Date is required.";
        document.getElementById("errStartDate").style.display = "block";
        hasError = true;
      }

      if (endDate && new Date(endDate) < new Date(startDate)) {
        document.getElementById("errEndDate").innerText = "⚠ End Date cannot be before Start Date.";
        document.getElementById("errEndDate").style.display = "block";
        hasError = true;
      }

      if (endDate && new Date(endDate) < new Date(today)) {
        document.getElementById("errEndDate").innerText = "⚠ End Date cannot be in the past.";
        document.getElementById("errEndDate").style.display = "block";
        hasError = true;
      }

      if (hasError) return;

      document.getElementById("certName").innerText = name;
      document.getElementById("certPosition").innerText = position;
      document.getElementById("certDepartment").innerText = department;
      document.getElementById("certStart").innerText = formatDate(startDate);
      document.getElementById("certEnd").innerText = endDate ? formatDate(endDate) : "Present";

      document.getElementById("formPage").style.display = "none";
      document.getElementById("certPage").style.display = "block";
      window.scrollTo(0,0);
    }

    

    function backToForm() {
      document.getElementById("formPage").style.display = "block";
      document.getElementById("certPage").style.display = "none";
      window.scrollTo(0,0);
    }