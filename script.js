const ask = (message) => {
    try {
        return prompt(message);
    } catch {
        return null;
    }
};

const visitorName = ask('กรุณากรอกชื่อของคุณ');
const welcomeName = visitorName?.trim() || 'ผู้เยี่ยมชม';
const welcomeMessage = document.getElementById('welcomeMessage');

welcomeMessage.textContent = `ยินดีต้อนรับคุณ ${welcomeName} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;

const pageInput = ask('คุณต้องการให้พัฒนาเว็บไซต์จำนวนกี่หน้า?');
const pageCount = Number(pageInput);
const estimateResult = document.getElementById('estimateResult');

if (pageInput === null) {
    estimateResult.textContent = 'ยกเลิกการประมาณค่าบริการ';
} else if (Number.isInteger(pageCount) && pageCount > 0) {
    const totalCost = pageCount * 500;
    estimateResult.textContent = `จำนวน ${pageCount.toLocaleString('th-TH')} หน้า รวมค่าบริการ ${totalCost.toLocaleString('th-TH')} บาท`;
} else {
    estimateResult.textContent = 'กรุณาเปิดหน้าเว็บอีกครั้งและกรอกจำนวนหน้าเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป';
}

