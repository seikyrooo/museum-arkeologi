# Museum Arkeologi

Latihan Bootstrap 5: halaman satu museum fiktif dengan dua koleksi dan penghitung harga tiket. Museumnya karangan, koleksinya sungguhan.

Buka `index.html` langsung di browser, atau jalankan lewat Docker:

```sh
docker build -t museum-arkeologi .
docker run -d --name museum-arkeologi -p 8086:80 museum-arkeologi
```

Halamannya ada di http://localhost:8086.

## Sumber

| Gambar | Asal | Lisensi |
|---|---|---|
| `stegosaurus.jpg` | [Stegosaurus Skeleton](https://commons.wikimedia.org/wiki/File:Stegosaurus_Skeleton_(36329568742).jpg), Gary Todd | CC0 |
| `nekara.jpg` | [Dong Son Bronze Drum](https://commons.wikimedia.org/wiki/File:Dong_Son_Bronze_Drum_(9980530496).jpg), Gary Todd | CC0 |
| `stegosaurus-marsh.png` | [The Dinosaurs of North America](https://commons.wikimedia.org/wiki/File:The_dinosaurs_of_North_America_(1896)_(20769931639).jpg), O.C. Marsh, 1896 | Domain publik |

Warna ketiganya diubah menjadi cokelat dan oranye.

Keterangan koleksi diambil dari [Natural History Museum](https://www.nhm.ac.uk/discover/stegosaurus-brought-to-life.html), [Imperial College London](https://www.imperial.ac.uk/news/164246/scientists-reveal-body-weight-worlds-most/), serta artikel Wikipedia tentang [Stegosaurus](https://en.wikipedia.org/wiki/Stegosaurus), [nekara](https://id.wikipedia.org/wiki/Nekara), dan [Bulan Pejeng](https://en.wikipedia.org/wiki/Moon_of_Pejeng).
