#!/bin/bash
# Builds ../game.js from the source parts in src/. Run from anywhere: bash dev/build.sh
set -e
D=$(cd "$(dirname "$0")" && pwd); cd "$D/src"
python3 -c "import os,json;n=sorted(f[:-5] for f in os.listdir('../../art') if f.endswith('.webp'));open('p0_artlist.js','w').write('const ARTLIST='+json.dumps(n)+';\\n')"
python3 -c "import json;open('p0_artmeta.js','w').write('const ARTMETA='+open('artmeta.json').read()+';\\nconst FRAMEMETA='+open('framemeta.json').read()+';\\n')"
cat p0_artlist.js p0_artmeta.js p1_data.js p2_core.js p2b_strat.js p3_units.js p3b_navy.js p4_bld.js p4b_siege.js p5_map.js p5b_maps2.js p6_ai.js p6b_wild.js p6c_ferry.js p6d_ai2.js p6e_fort.js p7_art.js p8_units.js p9_render.js p9b_layers.js p9c_detail.js p9d_audio.js p9e_world.js p9f_life.js p9g_impact.js p9h_after.js p9i_polish.js p9j_art.js p10_icons.js p10_input_base.js p10_ui.js p10b_controls.js p10c_modes.js p10d_story.js p10e_meta.js p10f_diplo.js p10g_kingdom.js p10h_campaign.js p10i_extras.js p10j_vets.js p10k_events.js p10l_conquest.js p10m_hotseat.js p10n_abil.js p10o_interior.js p10p_war.js p10q_upg.js p10r_realm.js p10s_fun.js p10t_news.js p10u_rail.js p10v_rail2.js p10w_camp2.js p10x_report.js p10y_v101.js p10z_v102.js p10zb_v103.js p10zd_chat.js p10ze_air.js p10zf_v120.js p10zg_ai120.js p10zh_camp3.js p10zi_v121.js p10zj_pad.js p10zk_train.js p10zl_v124.js p10zm_v125.js p10zn_v126.js p10zo_v128.js p10zp_v129.js p10zq_v130.js p10zr_v130b.js p10zs_space.js p10zt_space2.js p10zu_v132.js p10zv_v133.js p10zw_v133b.js p10zx_v134.js p10zy_v135.js p10zz_v136.js p12b_mesh.js p12d_late.js p12c_glb.js p12_3d.js p11_main.js > ../../game.js
rm -f p0_artlist.js p0_artmeta.js
node --check ../../game.js && echo BUILD_OK
