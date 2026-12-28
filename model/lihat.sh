# potongan sudut pandang biasa dari panorama, untuk diperiksa: lihat.sh <pano> <keluaran.png> <lebar potongan>
w=${3:-960}; h=$((w*5/8)); f=""; i=0; l=""
for a in "0:0" "90:-8" "180:-5" "-90:-5" "45:-35" "0:-60"; do f="$f[0:v]v360=e:flat:yaw=${a%%:*}:pitch=${a##*:}:h_fov=90:v_fov=64:w=$w:h=$h:interp=lanczos[v$i];"; l="$l[v$i]"; i=$((i+1)); done
ffmpeg -y -v error -i "$1" -filter_complex "$f${l}xstack=inputs=6:layout=0_0|w0_0|0_h0|w0_h0|0_h0+h1|w0_h0+h1" -frames:v 1 "$2"
