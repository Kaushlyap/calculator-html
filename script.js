function calculateTip() {
    const bill =parseFloat(document.getElementById("bill").value);
    const tipPercent = parseFloat(document.getElementById("tip").value);
    if (isNaN(bill) || isNaN(tipPercent)) {
        document.getElementById("result").textContent="Please Enter valid No." ;
        return ;
    }
    const tip =bill*(tipPercent/100);
    const  total = bill + tipPercent;
    document.getElementById("result").textContent = `Tip : ₹${tip.toFixed(2)}, Total :₹${total.toFixed(2)}`;
}