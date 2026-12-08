#!/usr/bin/env bash
# Downloads all site photos into src/assets/photos/ so builds need no network access.
set -euo pipefail
DIR="src/assets/photos"
mkdir -p "$DIR"

U="https://images.unsplash.com"
P="https://plus.unsplash.com"
Q="w=2000&q=80&fm=jpg&fit=crop"

while read -r name url; do
  [ -z "$name" ] && continue
  if [ -f "$DIR/$name.jpg" ]; then echo "skip  $name"; continue; fi
  echo "fetch $name"
  curl -fsSL --retry 3 -o "$DIR/$name.jpg" "$url"
done <<LIST
bed-king          $U/photo-1631049307264-da0ec9d70304?$Q
sofa-living       $U/photo-1555041469-a586c61ea9bc?$Q
kitchen-modular   $U/photo-1684397671650-68fd1417fb3d?$Q
tv-unit           $U/photo-1760155089939-1c9d2a45c0e8?$Q
sofa-category     $U/photo-1493663284031-b7e3aefcae8e?$Q
dining            $U/photo-1617806118233-18e1de247200?$Q
wardrobe          $U/photo-1722349674028-a148f4364e43?$Q
office-desk       $U/photo-1623177623442-979c1e42c255?$Q
tv-panel          $U/photo-1745429523637-60f5986cc1db?$Q
kitchen-cabinets  $U/photo-1682662044733-9120471befc7?$Q
study-table       $U/photo-1666876644556-05f782fe49da?$Q
sofa-l-shape      $P/premium_photo-1683141126317-43903b572927?$Q
workstation       $U/photo-1590177600178-c2597bd63ea7?$Q
kids-study        $P/premium_photo-1732721750834-9041a9ce16e1?$Q
single-cot        $U/photo-1771862956412-6ce9a725eb22?$Q
dressing-table    https://images.pexels.com/photos/35547043/pexels-photo-35547043.jpeg?auto=compress&cs=tinysrgb&w=2000
sofa-classic      $U/photo-1648657458755-74ceaf075f18?$Q
bookshelf         $U/photo-1720007292383-c8516d467bd0?$Q
about-interior    $P/premium_photo-1702830270404-e45534fe75fa?$Q
LIST
echo "Done: $(ls "$DIR" | wc -l) images in $DIR"
