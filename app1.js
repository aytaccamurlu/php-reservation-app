const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Middleware (Form verilerini okumak için)
app.use(bodyParser.urlencoded({ extended: true }));

// Geçici Veri Deposu (Gerçek projede veritabanı kullanılır)
let takipVerileri = [
    { calisan: "Ahmet Yılmaz", hafta: 1, ziyaret: 12, gorusme: 8, siparis: 5, tahsilat: 15000 },
    { calisan: "Ayşe Demir", hafta: 1, ziyaret: 15, gorusme: 10, siparis: 7, tahsilat: 22000 }
];

// Ana Sayfa ve Form Arayüzü
app.get('/', (req, res) => {
    let tabloSatirlari = takipVerileri.map(veri => `
        <tr>
            <td>${veri.calisan}</td>
            <td>${veri.hafta}. Hafta</td>
            <td>${veri.ziyaret}</td>
            <td>${veri.gorusme}</td>
            <td><span class="badge bg-success">${veri.siparis}</span></td>
            <td><strong>${Number(veri.tahsilat).toLocaleString('tr-TR')} TL</strong></td>
        </tr>
    `).join('');

    res.send(`
        <!DOCTYPE html>
        <html lang="tr">
        <head>
            <meta charset="UTF-8">
            <title>Haftalık Müşteri Takip Sistemi</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
                body { background-color: #f4f7f6; padding-top: 30px; }
                .card { border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
            </style>
        </head>
        <body>
            <div class="container">
                <h2 class="text-center mb-4 text-primary">📊 Müşteri Ziyaret & Satış Takip Paneli</h2>
                
                <div class="row">
                    <div class="col-md-4">
                        <div class="card p-4 mb-4">
                            <h5 class="card-title border-bottom pb-2">Yeni Kayıt Ekle</h5>
                            <form action="/ekle" method="POST">
                                <div class="mb-3">
                                    <label class="form-label">Çalışan Seçin</label>
                                    <select name="calisan" class="form-select" required>
                                        <option value="Ahmet Yılmaz">Ahmet Yılmaz</option>
                                        <option value="Ayşe Demir">Ayşe Demir</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Hafta</label>
                                    <input type="number" name="hafta" class="form-control" min="1" max="52" placeholder="Örn: 1" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Ziyaret Edilen Müşteri (1-40)</label>
                                    <input type="number" name="ziyaret" class="form-control" min="0" max="40" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Başarılı Görüşme Sayısı</label>
                                    <input type="number" name="gorusme" class="form-control" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Alınan Sipariş Adedi</label>
                                    <input type="number" name="siparis" class="form-control" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Tahsilat Tutarı (TL)</label>
                                    <input type="number" name="tahsilat" class="form-control" step="0.01" required>
                                </div>
                                <button type="submit" class="btn btn-primary w-100">Veriyi Kaydet</button>
                            </form>
                        </div>
                    </div>

                    <div class="col-md-8">
                        <div class="card p-4">
                            <h5 class="card-title border-bottom pb-2">Güncel Haftalık Veriler</h5>
                            <table class="table table-striped align-middle">
                                <thead class="table-dark">
                                    <tr>
                                        <th>Çalışan</th>
                                        <th>Hafta</th>
                                        <th>Ziyaret</th>
                                        <th>Görüşme</th>
                                        <th>Sipariş</th>
                                        <th>Tahsilat</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${tabloSatirlari}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `);
});

// Veri Kaydetme İşlemi (POST)
app.post('/ekle', (req, res) => {
    const yeniKayit = {
        calisan: req.body.calisan,
        hafta: parseInt(req.body.hafta),
        ziyaret: parseInt(req.body.ziyaret),
        gorusme: parseInt(req.body.gorusme),
        siparis: parseInt(req.body.siparis),
        tahsilat: parseFloat(req.body.tahsilat)
    };

    takipVerileri.unshift(yeniKayit); // Yeni kaydı listenin başına ekle
    res.redirect('/'); // Ana sayfaya geri dön ve güncel tabloyu göster
});

app.listen(port, () => {
    console.log(`Sistem aktif: http://localhost:${port}`);
});