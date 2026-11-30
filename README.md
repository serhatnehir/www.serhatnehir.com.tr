# www.serhatnehir.com.tr

Kişisel site kaynakları.

## GitHub'a otomatik yükleme

`github-yukle.bat` dosyasına çift tıklayın. Betik sırayla:

1. Siteyi yeniden üretir (`node kitaplik-araci/uret.js`).
2. Tüm değişiklikleri ekler.
3. Commit oluşturur (mesaj vermezseniz tarih/saat ile otomatik).
4. GitHub'daki `main` dalıyla eşitler ve gönderir.

İsterseniz commit mesajını parametre olarak verebilirsiniz:

```powershell
github-yukle.bat "Yeni makale eklendi"
```

## Kitaplık

Kitapların listesi ana sayfadaki **Kitaplarım** bölümündedir:
`https://www.serhatnehir.com.tr/#kitaplarim`

Kitap sırasını ve satın alma bağlantılarını yönetmek için `/admin` sayfasını kullanın.
Ayrıntılar: `kitaplik-araci/README.md`.
