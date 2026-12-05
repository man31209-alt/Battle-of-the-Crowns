const ARTLIST=["a_bandit", "a_boar", "a_boar_carc", "a_chicken", "a_deer", "a_deer_carc", "a_sheep", "a_sheep_carc", "a_wolf", "b_airfield", "b_airfield_e3", "b_barracks_e1", "b_barracks_e2", "b_barracks_e3", "b_barracks_east", "b_barracks_mid", "b_barracks_norse", "b_barracks_west", "b_btower", "b_bunker", "b_castle_byzantines", "b_castle_castilians", "b_castle_celts", "b_castle_chinese", "b_castle_e1", "b_castle_e2", "b_castle_e3", "b_castle_english", "b_castle_ethiopians", "b_castle_french", "b_castle_germans", "b_castle_japanese", "b_castle_koreans", "b_castle_malians", "b_castle_mongols", "b_castle_ottomans", "b_castle_persians", "b_castle_poles", "b_castle_rus", "b_castle_saracens", "b_castle_scots", "b_castle_vikings", "b_coastgun", "b_corral_e1", "b_corral_e2", "b_corral_e3", "b_corral_east", "b_corral_mid", "b_corral_norse", "b_corral_west", "b_dock_e1", "b_dock_e2", "b_dock_e3", "b_factory", "b_factory_e3", "b_farmstead_e1", "b_farmstead_e2", "b_farmstead_e3", "b_farmstead_east", "b_farmstead_mid", "b_farmstead_norse", "b_farmstead_west", "b_gate", "b_gate_e1", "b_gate_e1_open", "b_gate_e2", "b_gate_e2_open", "b_gate_e3", "b_gate_e3_open", "b_gate_open", "b_gate_sand", "b_gate_sand_open", "b_house_byzantines", "b_house_castilians", "b_house_celts", "b_house_chinese", "b_house_e1", "b_house_e2", "b_house_e3", "b_house_english", "b_house_ethiopians", "b_house_french", "b_house_germans", "b_house_japanese", "b_house_koreans", "b_house_malians", "b_house_mongols", "b_house_ottomans", "b_house_persians", "b_house_poles", "b_house_rus", "b_house_saracens", "b_house_scots", "b_house_vikings", "b_market_e1", "b_market_e2", "b_market_e3", "b_market_east", "b_market_mid", "b_market_norse", "b_market_west", "b_merccamp", "b_merccamp_e2", "b_outpost_e2", "b_outpost_e3", "b_outpost_east", "b_outpost_mid", "b_outpost_norse", "b_outpost_west", "b_pgate", "b_pgate_open", "b_pier", "b_pier_e2", "b_pier_e3", "b_powerplant", "b_radar", "b_range_e1", "b_range_e2", "b_range_e3", "b_range_east", "b_range_mid", "b_range_norse", "b_range_west", "b_refinery", "b_sam", "b_sentry_east", "b_sentry_mid", "b_sentry_norse", "b_sentry_west", "b_silo", "b_smith_e1", "b_smith_e2", "b_smith_e3", "b_smith_east", "b_smith_mid", "b_smith_norse", "b_smith_west", "b_stable_e1", "b_stable_e2", "b_stable_e3", "b_stable_east", "b_stable_mid", "b_stable_norse", "b_stable_west", "b_station", "b_station_e3", "b_storehouse_e1", "b_storehouse_e2", "b_storehouse_e3", "b_storehouse_east", "b_storehouse_mid", "b_storehouse_norse", "b_storehouse_west", "b_tc_byzantines", "b_tc_castilians", "b_tc_celts", "b_tc_chinese", "b_tc_e1", "b_tc_e2", "b_tc_e3", "b_tc_english", "b_tc_ethiopians", "b_tc_french", "b_tc_germans", "b_tc_japanese", "b_tc_koreans", "b_tc_malians", "b_tc_mongols", "b_tc_ottomans", "b_tc_persians", "b_tc_poles", "b_tc_rus", "b_tc_saracens", "b_tc_scots", "b_tc_vikings", "b_tc_west", "b_temple_byzantines", "b_temple_castilians", "b_temple_celts", "b_temple_chinese", "b_temple_e1", "b_temple_e2", "b_temple_e3", "b_temple_english", "b_temple_ethiopians", "b_temple_french", "b_temple_germans", "b_temple_japanese", "b_temple_koreans", "b_temple_malians", "b_temple_mongols", "b_temple_ottomans", "b_temple_persians", "b_temple_poles", "b_temple_rus", "b_temple_saracens", "b_temple_scots", "b_temple_vikings", "b_tower_e1", "b_tower_e2", "b_tower_e3", "b_tower_east", "b_tower_mid", "b_tower_norse", "b_tower_west", "b_trench", "b_village", "b_village_e1", "b_village_e2", "b_village_e3", "b_well_e1", "b_well_e2", "b_well_e3", "b_well_east", "b_well_mid", "b_well_norse", "b_well_west", "b_wonder_byzantines", "b_wonder_castilians", "b_wonder_celts", "b_wonder_chinese", "b_wonder_e3", "b_wonder_e3pad", "b_wonder_english", "b_wonder_ethiopians", "b_wonder_french", "b_wonder_germans", "b_wonder_japanese", "b_wonder_koreans", "b_wonder_malians", "b_wonder_mongols", "b_wonder_ottomans", "b_wonder_persians", "b_wonder_poles", "b_wonder_rus", "b_wonder_saracens", "b_wonder_scots", "b_wonder_vikings", "b_workshop_e1", "b_workshop_e2", "b_workshop_e3", "b_workshop_east", "b_workshop_mid", "b_workshop_norse", "b_workshop_west", "e_berry", "e_dock", "e_field", "e_gold", "e_iron", "e_palm_0", "e_palm_1", "e_rocket", "e_snowtree_0", "e_snowtree_1", "e_stone", "e_tree_0", "e_tree_1", "e_tree_2", "e_tree_3", "e_tree_4", "e_tree_5", "i_barracks_africa", "i_barracks_east", "i_barracks_mid", "i_barracks_norse", "i_barracks_steppe", "i_barracks_west", "i_castle_africa", "i_castle_east", "i_castle_mid", "i_castle_norse", "i_castle_steppe", "i_castle_west", "i_dock", "i_farmstead", "i_house_africa", "i_house_east", "i_house_mid", "i_house_norse", "i_house_steppe", "i_house_west", "i_market_africa", "i_market_east", "i_market_mid", "i_market_norse", "i_market_steppe", "i_market_west", "i_range", "i_sentry", "i_smith_africa", "i_smith_east", "i_smith_mid", "i_smith_norse", "i_smith_steppe", "i_smith_west", "i_stable", "i_storehouse", "i_tc_africa", "i_tc_east", "i_tc_mid", "i_tc_norse", "i_tc_steppe", "i_tc_west", "i_temple_africa", "i_temple_east", "i_temple_mid", "i_temple_norse", "i_temple_steppe", "i_temple_west", "i_tourney_arch", "i_tourney_joust", "i_tower", "i_wonder", "i_workshop", "l_byzantines", "l_byzantines_e2", "l_castilians", "l_castilians_e2", "l_celts", "l_celts_e2", "l_chinese", "l_chinese_e2", "l_english", "l_english_e2", "l_ethiopians", "l_ethiopians_e2", "l_french", "l_french_e2", "l_germans", "l_germans_e2", "l_japanese", "l_japanese_e2", "l_koreans", "l_koreans_e2", "l_malians", "l_malians_e2", "l_mongols", "l_mongols_e2", "l_ottomans", "l_ottomans_e2", "l_persians", "l_persians_e2", "l_poles", "l_poles_e2", "l_rus", "l_rus_e2", "l_saracens", "l_saracens_e2", "l_scots", "l_scots_e2", "l_vikings", "l_vikings_e2", "t_asphalt", "t_cliff", "t_cobble", "t_dirt", "t_field0", "t_field1", "t_field2", "t_grass", "t_palwood", "t_sand", "t_setts", "t_snow", "t_wallbrick", "t_wallconc", "t_wallsand", "t_wallstone", "u_aagun", "u_aagun_b", "u_archer_africa", "u_archer_africa__draw", "u_archer_africa_b", "u_archer_east", "u_archer_east__draw", "u_archer_east_b", "u_archer_mid", "u_archer_mid__draw", "u_archer_mid_b", "u_archer_norse", "u_archer_norse__draw", "u_archer_norse_b", "u_archer_steppe", "u_archer_steppe__draw", "u_archer_steppe_b", "u_archer_west", "u_archer_west__draw", "u_archer_west_b", "u_armcar", "u_armcar_b", "u_arquebus", "u_arquebus__draw", "u_arquebus_b", "u_artillery", "u_artillery_b", "u_atrain", "u_atrain_b", "u_awagon", "u_awagon_b", "u_bazooka", "u_bazooka__draw", "u_bazooka_b", "u_berserker", "u_berserker__atk1", "u_berserker__atk2", "u_berserker_b", "u_biplane", "u_biplane_b", "u_bombard", "u_bombard_b", "u_bomber", "u_bomber_b", "u_carrack", "u_carrack_b", "u_carrier", "u_carrier_b", "u_cataphract", "u_cataphract__atk1", "u_cataphract__atk2", "u_cataphract_b", "u_cavalier_africa", "u_cavalier_africa__atk1", "u_cavalier_africa__atk2", "u_cavalier_africa_b", "u_cavalier_east", "u_cavalier_east__atk1", "u_cavalier_east__atk2", "u_cavalier_east_b", "u_cavalier_mid", "u_cavalier_mid__atk1", "u_cavalier_mid__atk2", "u_cavalier_mid_b", "u_cavalier_norse", "u_cavalier_norse__atk1", "u_cavalier_norse__atk2", "u_cavalier_norse_b", "u_cavalier_steppe", "u_cavalier_steppe__atk1", "u_cavalier_steppe__atk2", "u_cavalier_steppe_b", "u_cavalier_west", "u_cavalier_west__atk1", "u_cavalier_west__atk2", "u_cavalier_west_b", "u_champ_africa", "u_champ_africa__atk1", "u_champ_africa__atk2", "u_champ_africa_b", "u_champ_east", "u_champ_east__atk1", "u_champ_east__atk2", "u_champ_east_b", "u_champ_mid", "u_champ_mid__atk1", "u_champ_mid__atk2", "u_champ_mid_b", "u_champ_norse", "u_champ_norse__atk1", "u_champ_norse__atk2", "u_champ_norse_b", "u_champ_west", "u_champ_west__atk1", "u_champ_west__atk2", "u_champ_west_b", "u_chukonu", "u_chukonu__draw", "u_chukonu_b", "u_cog", "u_cog_b", "u_cog_e2", "u_cog_e2_b", "u_cog_e3", "u_cog_e3_b", "u_commando", "u_commando__draw", "u_commando_b", "u_cuirassier", "u_cuirassier_b", "u_demoship", "u_demoship_b", "u_destroyer", "u_destroyer_b", "u_dragoon", "u_dragoon_b", "u_dreadnought", "u_dreadnought_b", "u_druzhina", "u_druzhina__atk1", "u_druzhina__atk2", "u_druzhina_b", "u_elitearcher_africa", "u_elitearcher_africa__draw", "u_elitearcher_africa_b", "u_elitearcher_east", "u_elitearcher_east__draw", "u_elitearcher_east_b", "u_elitearcher_mid", "u_elitearcher_mid__draw", "u_elitearcher_mid_b", "u_elitearcher_norse", "u_elitearcher_norse__draw", "u_elitearcher_norse_b", "u_elitearcher_steppe", "u_elitearcher_steppe__draw", "u_elitearcher_steppe_b", "u_elitearcher_west", "u_elitearcher_west__draw", "u_elitearcher_west_b", "u_engineer", "u_engineer_b", "u_fieldgun", "u_fieldgun_b", "u_fighter", "u_fighter_b", "u_fireship", "u_fireship_b", "u_fishboat", "u_fishboat_b", "u_fishboat_e2", "u_fishboat_e2_b", "u_fishboat_e3", "u_fishboat_e3_b", "u_flatcar", "u_flatcar_b", "u_flatcar_e3", "u_flatcar_e3_b", "u_galley", "u_galley_b", "u_gatling", "u_gatling_b", "u_gbeto", "u_gbeto__atk1", "u_gbeto__atk2", "u_gbeto_b", "u_gendarme", "u_gendarme__atk1", "u_gendarme__atk2", "u_gendarme_b", "u_h_byzantines", "u_h_byzantines__atk1", "u_h_byzantines__atk2", "u_h_byzantines_b", "u_h_byzantines_e1", "u_h_byzantines_e1_b", "u_h_byzantines_e2", "u_h_byzantines_e2_b", "u_h_byzantines_e3", "u_h_byzantines_e3_b", "u_h_castilians", "u_h_castilians__atk1", "u_h_castilians__atk2", "u_h_castilians_b", "u_h_castilians_e1", "u_h_castilians_e1_b", "u_h_castilians_e2", "u_h_castilians_e2_b", "u_h_castilians_e3", "u_h_castilians_e3_b", "u_h_celts", "u_h_celts__atk1", "u_h_celts__atk2", "u_h_celts_b", "u_h_celts_e1", "u_h_celts_e1_b", "u_h_celts_e2", "u_h_celts_e2_b", "u_h_celts_e3", "u_h_celts_e3_b", "u_h_chinese", "u_h_chinese__atk1", "u_h_chinese__atk2", "u_h_chinese_b", "u_h_chinese_e1", "u_h_chinese_e1_b", "u_h_chinese_e2", "u_h_chinese_e2_b", "u_h_chinese_e3", "u_h_chinese_e3_b", "u_h_english", "u_h_english__atk1", "u_h_english__atk2", "u_h_english_b", "u_h_english_e1", "u_h_english_e1_b", "u_h_english_e2", "u_h_english_e2_b", "u_h_english_e3", "u_h_english_e3_b", "u_h_ethiopians", "u_h_ethiopians__atk1", "u_h_ethiopians__atk2", "u_h_ethiopians_b", "u_h_ethiopians_e1", "u_h_ethiopians_e1_b", "u_h_ethiopians_e2", "u_h_ethiopians_e2_b", "u_h_ethiopians_e3", "u_h_ethiopians_e3_b", "u_h_french", "u_h_french__atk1", "u_h_french__atk2", "u_h_french_b", "u_h_french_e1", "u_h_french_e1_b", "u_h_french_e2", "u_h_french_e2_b", "u_h_french_e3", "u_h_french_e3_b", "u_h_germans", "u_h_germans__atk1", "u_h_germans__atk2", "u_h_germans_b", "u_h_germans_e1", "u_h_germans_e1_b", "u_h_germans_e2", "u_h_germans_e2_b", "u_h_germans_e3", "u_h_germans_e3_b", "u_h_japanese", "u_h_japanese__atk1", "u_h_japanese__atk2", "u_h_japanese_b", "u_h_japanese_e1", "u_h_japanese_e1_b", "u_h_japanese_e2", "u_h_japanese_e2_b", "u_h_japanese_e3", "u_h_japanese_e3_b", "u_h_koreans", "u_h_koreans__atk1", "u_h_koreans__atk2", "u_h_koreans_b", "u_h_koreans_e1", "u_h_koreans_e1_b", "u_h_koreans_e2", "u_h_koreans_e2_b", "u_h_koreans_e3", "u_h_koreans_e3_b", "u_h_malians", "u_h_malians__atk1", "u_h_malians__atk2", "u_h_malians_b", "u_h_malians_e1", "u_h_malians_e1_b", "u_h_malians_e2", "u_h_malians_e2_b", "u_h_malians_e3", "u_h_malians_e3_b", "u_h_mongols", "u_h_mongols__draw", "u_h_mongols_b", "u_h_mongols_e1", "u_h_mongols_e1_b", "u_h_mongols_e2", "u_h_mongols_e2_b", "u_h_mongols_e3", "u_h_mongols_e3_b", "u_h_ottomans", "u_h_ottomans__atk1", "u_h_ottomans__atk2", "u_h_ottomans_b", "u_h_ottomans_e1", "u_h_ottomans_e1_b", "u_h_ottomans_e2", "u_h_ottomans_e2_b", "u_h_ottomans_e3", "u_h_ottomans_e3_b", "u_h_persians", "u_h_persians__atk1", "u_h_persians__atk2", "u_h_persians_b", "u_h_persians_e1", "u_h_persians_e1_b", "u_h_persians_e2", "u_h_persians_e2_b", "u_h_persians_e3", "u_h_persians_e3_b", "u_h_poles", "u_h_poles__atk1", "u_h_poles__atk2", "u_h_poles_b", "u_h_poles_e1", "u_h_poles_e1_b", "u_h_poles_e2", "u_h_poles_e2_b", "u_h_poles_e3", "u_h_poles_e3_b", "u_h_rus", "u_h_rus__atk1", "u_h_rus__atk2", "u_h_rus_b", "u_h_rus_e1", "u_h_rus_e1_b", "u_h_rus_e2", "u_h_rus_e2_b", "u_h_rus_e3", "u_h_rus_e3_b", "u_h_saracens", "u_h_saracens__atk1", "u_h_saracens__atk2", "u_h_saracens_b", "u_h_saracens_e1", "u_h_saracens_e1_b", "u_h_saracens_e2", "u_h_saracens_e2_b", "u_h_saracens_e3", "u_h_saracens_e3_b", "u_h_scots", "u_h_scots__atk1", "u_h_scots__atk2", "u_h_scots_b", "u_h_scots_e1", "u_h_scots_e1_b", "u_h_scots_e2", "u_h_scots_e2_b", "u_h_scots_e3", "u_h_scots_e3_b", "u_h_vikings", "u_h_vikings__atk1", "u_h_vikings__atk2", "u_h_vikings_b", "u_h_vikings_e1", "u_h_vikings_e1_b", "u_h_vikings_e2", "u_h_vikings_e2_b", "u_h_vikings_e3", "u_h_vikings_e3_b", "u_halberd_africa", "u_halberd_africa__atk1", "u_halberd_africa__atk2", "u_halberd_africa_b", "u_halberd_east", "u_halberd_east__atk1", "u_halberd_east__atk2", "u_halberd_east_b", "u_halberd_mid", "u_halberd_mid__atk1", "u_halberd_mid__atk2", "u_halberd_mid_b", "u_halberd_norse", "u_halberd_norse__atk1", "u_halberd_norse__atk2", "u_halberd_norse_b", "u_halberd_west", "u_halberd_west__atk1", "u_halberd_west__atk2", "u_halberd_west_b", "u_heli", "u_heli_b", "u_highlander", "u_highlander__atk1", "u_highlander__atk2", "u_highlander_b", "u_howitzer", "u_howitzer_b", "u_hussar", "u_hussar__atk1", "u_hussar__atk2", "u_hussar_b", "u_hwarang", "u_hwarang__draw", "u_hwarang_b", "u_ifv", "u_ifv_b", "u_infantry", "u_infantry__draw", "u_infantry_b", "u_ironclad", "u_ironclad_b", "u_janissary", "u_janissary__draw", "u_janissary_b", "u_jet", "u_jet_b", "u_jinete", "u_jinete__draw", "u_jinete_b", "u_king_africa", "u_king_africa__atk1", "u_king_africa__atk2", "u_king_africa_b", "u_king_e2", "u_king_e2_b", "u_king_e3", "u_king_e3_b", "u_king_east", "u_king_east__atk1", "u_king_east__atk2", "u_king_east_b", "u_king_mid", "u_king_mid__atk1", "u_king_mid__atk2", "u_king_mid_b", "u_king_norse", "u_king_norse__atk1", "u_king_norse__atk2", "u_king_norse_b", "u_king_steppe", "u_king_steppe__atk1", "u_king_steppe__atk2", "u_king_steppe_b", "u_king_west", "u_king_west__atk1", "u_king_west__atk2", "u_king_west_b", "u_knight_africa", "u_knight_africa__atk1", "u_knight_africa__atk2", "u_knight_africa_b", "u_knight_east", "u_knight_east__atk1", "u_knight_east__atk2", "u_knight_east_b", "u_knight_mid", "u_knight_mid__atk1", "u_knight_mid__atk2", "u_knight_mid_b", "u_knight_norse", "u_knight_norse__atk1", "u_knight_norse__atk2", "u_knight_norse_b", "u_knight_steppe", "u_knight_steppe__atk1", "u_knight_steppe__atk2", "u_knight_steppe_b", "u_knight_west", "u_knight_west__atk1", "u_knight_west__atk2", "u_knight_west_b", "u_landsknecht", "u_landsknecht__atk1", "u_landsknecht__atk2", "u_landsknecht_b", "u_lightcav_africa", "u_lightcav_africa__atk1", "u_lightcav_africa__atk2", "u_lightcav_africa_b", "u_lightcav_east", "u_lightcav_east__atk1", "u_lightcav_east__atk2", "u_lightcav_east_b", "u_lightcav_mid", "u_lightcav_mid__atk1", "u_lightcav_mid__atk2", "u_lightcav_mid_b", "u_lightcav_norse", "u_lightcav_norse__atk1", "u_lightcav_norse__atk2", "u_lightcav_norse_b", "u_lightcav_steppe", "u_lightcav_steppe__atk1", "u_lightcav_steppe__atk2", "u_lightcav_steppe_b", "u_lightcav_west", "u_lightcav_west__atk1", "u_lightcav_west__atk2", "u_lightcav_west_b", "u_longbow", "u_longbow__draw", "u_longbow_b", "u_longsword_africa", "u_longsword_africa__atk1", "u_longsword_africa__atk2", "u_longsword_africa_b", "u_longsword_east", "u_longsword_east__atk1", "u_longsword_east__atk2", "u_longsword_east_b", "u_longsword_mid", "u_longsword_mid__atk1", "u_longsword_mid__atk2", "u_longsword_mid_b", "u_longsword_norse", "u_longsword_norse__atk1", "u_longsword_norse__atk2", "u_longsword_norse_b", "u_longsword_west", "u_longsword_west__atk1", "u_longsword_west__atk2", "u_longsword_west_b", "u_mameluke", "u_mameluke__atk1", "u_mameluke__atk2", "u_mameluke_b", "u_manatarms_africa", "u_manatarms_africa__atk1", "u_manatarms_africa__atk2", "u_manatarms_africa_b", "u_manatarms_east", "u_manatarms_east__atk1", "u_manatarms_east__atk2", "u_manatarms_east_b", "u_manatarms_mid", "u_manatarms_mid__atk1", "u_manatarms_mid__atk2", "u_manatarms_mid_b", "u_manatarms_norse", "u_manatarms_norse__atk1", "u_manatarms_norse__atk2", "u_manatarms_norse_b", "u_manatarms_west", "u_manatarms_west__atk1", "u_manatarms_west__atk2", "u_manatarms_west_b", "u_mangonel", "u_mangudai", "u_mangudai__draw", "u_mangudai_b", "u_marine", "u_marine__draw", "u_marine_b", "u_mbt", "u_mbt_b", "u_merchant", "u_merchant_b", "u_merchant_e2", "u_merchant_e2_b", "u_merchant_e3", "u_merchant_e3_b", "u_mgun", "u_mgun_b", "u_militia", "u_militia__atk1", "u_militia__atk2", "u_militia_africa", "u_militia_africa__atk1", "u_militia_africa__atk2", "u_militia_africa_b", "u_militia_east", "u_militia_east__atk1", "u_militia_east__atk2", "u_militia_east_b", "u_militia_mid", "u_militia_mid__atk1", "u_militia_mid__atk2", "u_militia_mid_b", "u_militia_norse", "u_militia_norse__atk1", "u_militia_norse__atk2", "u_militia_norse_b", "u_militia_steppe", "u_militia_steppe__atk1", "u_militia_steppe__atk2", "u_militia_steppe_b", "u_militia_west", "u_militia_west__atk1", "u_militia_west__atk2", "u_militia_west_b", "u_monk_africa", "u_monk_africa__heal1", "u_monk_africa_b", "u_monk_e2", "u_monk_e2__heal1", "u_monk_e2_b", "u_monk_e3", "u_monk_e3__heal1", "u_monk_e3_b", "u_monk_east", "u_monk_east__heal1", "u_monk_east_b", "u_monk_mid", "u_monk_mid__heal1", "u_monk_mid_b", "u_monk_norse", "u_monk_norse__heal1", "u_monk_norse_b", "u_monk_steppe", "u_monk_steppe__heal1", "u_monk_steppe_b", "u_monk_west", "u_monk_west__heal1", "u_monk_west_b", "u_mtank", "u_mtank_b", "u_musketeer", "u_musketeer__draw", "u_musketeer_b", "u_paladin_africa", "u_paladin_africa__atk1", "u_paladin_africa__atk2", "u_paladin_africa_b", "u_paladin_east", "u_paladin_east__atk1", "u_paladin_east__atk2", "u_paladin_east_b", "u_paladin_mid", "u_paladin_mid__atk1", "u_paladin_mid__atk2", "u_paladin_mid_b", "u_paladin_norse", "u_paladin_norse__atk1", "u_paladin_norse__atk2", "u_paladin_norse_b", "u_paladin_steppe", "u_paladin_steppe__atk1", "u_paladin_steppe__atk2", "u_paladin_steppe_b", "u_paladin_west", "u_paladin_west__atk1", "u_paladin_west__atk2", "u_paladin_west_b", "u_pikeman_africa", "u_pikeman_africa__atk1", "u_pikeman_africa__atk2", "u_pikeman_africa_b", "u_pikeman_east", "u_pikeman_east__atk1", "u_pikeman_east__atk2", "u_pikeman_east_b", "u_pikeman_mid", "u_pikeman_mid__atk1", "u_pikeman_mid__atk2", "u_pikeman_mid_b", "u_pikeman_norse", "u_pikeman_norse__atk1", "u_pikeman_norse__atk2", "u_pikeman_norse_b", "u_pikeman_west", "u_pikeman_west__atk1", "u_pikeman_west__atk2", "u_pikeman_west_b", "u_railcar", "u_railcar_b", "u_railgun", "u_railgun_b", "u_ram", "u_ram_b", "u_rifleman", "u_rifleman__draw", "u_rifleman_b", "u_rocket", "u_rocket_b", "u_samurai", "u_samurai__atk1", "u_samurai__atk2", "u_samurai_b", "u_savaran", "u_savaran__atk1", "u_savaran__atk2", "u_savaran_b", "u_scout_africa", "u_scout_africa__atk1", "u_scout_africa__atk2", "u_scout_africa_b", "u_scout_east", "u_scout_east__atk1", "u_scout_east__atk2", "u_scout_east_b", "u_scout_mid", "u_scout_mid__atk1", "u_scout_mid__atk2", "u_scout_mid_b", "u_scout_norse", "u_scout_norse__atk1", "u_scout_norse__atk2", "u_scout_norse_b", "u_scout_steppe", "u_scout_steppe__atk1", "u_scout_steppe__atk2", "u_scout_steppe_b", "u_scout_west", "u_scout_west__atk1", "u_scout_west__atk2", "u_scout_west_b", "u_shipline", "u_shipline_b", "u_shotel", "u_shotel__atk1", "u_shotel__atk2", "u_shotel_b", "u_smg", "u_smg__draw", "u_smg_b", "u_sniper", "u_sniper__draw", "u_sniper_b", "u_spear_africa", "u_spear_africa__atk1", "u_spear_africa__atk2", "u_spear_africa_b", "u_spear_east", "u_spear_east__atk1", "u_spear_east__atk2", "u_spear_east_b", "u_spear_mid", "u_spear_mid__atk1", "u_spear_mid__atk2", "u_spear_mid_b", "u_spear_norse", "u_spear_norse__atk1", "u_spear_norse__atk2", "u_spear_norse_b", "u_spear_steppe", "u_spear_steppe__atk1", "u_spear_steppe__atk2", "u_spear_steppe_b", "u_spear_west", "u_spear_west__atk1", "u_spear_west__atk2", "u_spear_west_b", "u_spg", "u_spg_b", "u_spy", "u_spy__atk1", "u_spy__atk2", "u_spy_b", "u_spy_e2", "u_spy_e2_b", "u_spy_e3", "u_spy_e3_b", "u_stower", "u_stower_b", "u_submarine", "u_submarine_b", "u_tank", "u_tank_b", "u_torpboat", "u_torpboat_b", "u_trader", "u_trader_b", "u_trader_e2", "u_trader_e2_b", "u_trader_e3", "u_trader_e3_b", "u_train", "u_train_b", "u_train_e3", "u_train_e3_b", "u_transport", "u_transport_b", "u_treb", "u_treb_b", "u_villager_byzantines", "u_villager_byzantines__build1", "u_villager_byzantines__build2", "u_villager_byzantines__chop1", "u_villager_byzantines__chop2", "u_villager_byzantines__farm1", "u_villager_byzantines__farm2", "u_villager_byzantines__mine1", "u_villager_byzantines__mine2", "u_villager_byzantines_b", "u_villager_castilians", "u_villager_castilians__build1", "u_villager_castilians__build2", "u_villager_castilians__chop1", "u_villager_castilians__chop2", "u_villager_castilians__farm1", "u_villager_castilians__farm2", "u_villager_castilians__mine1", "u_villager_castilians__mine2", "u_villager_castilians_b", "u_villager_celts", "u_villager_celts__build1", "u_villager_celts__build2", "u_villager_celts__chop1", "u_villager_celts__chop2", "u_villager_celts__farm1", "u_villager_celts__farm2", "u_villager_celts__mine1", "u_villager_celts__mine2", "u_villager_celts_b", "u_villager_chinese", "u_villager_chinese__build1", "u_villager_chinese__build2", "u_villager_chinese__chop1", "u_villager_chinese__chop2", "u_villager_chinese__farm1", "u_villager_chinese__farm2", "u_villager_chinese__mine1", "u_villager_chinese__mine2", "u_villager_chinese_b", "u_villager_e1", "u_villager_e1__build1", "u_villager_e1__build2", "u_villager_e1__chop1", "u_villager_e1__chop2", "u_villager_e1__farm1", "u_villager_e1__farm2", "u_villager_e1__mine1", "u_villager_e1__mine2", "u_villager_e1_b", "u_villager_e2", "u_villager_e2__build1", "u_villager_e2__build2", "u_villager_e2__chop1", "u_villager_e2__chop2", "u_villager_e2__farm1", "u_villager_e2__farm2", "u_villager_e2__mine1", "u_villager_e2__mine2", "u_villager_e2_b", "u_villager_e3", "u_villager_e3__build1", "u_villager_e3__build2", "u_villager_e3__chop1", "u_villager_e3__chop2", "u_villager_e3__farm1", "u_villager_e3__farm2", "u_villager_e3__mine1", "u_villager_e3__mine2", "u_villager_e3_b", "u_villager_english", "u_villager_english__build1", "u_villager_english__build2", "u_villager_english__chop1", "u_villager_english__chop2", "u_villager_english__farm1", "u_villager_english__farm2", "u_villager_english__mine1", "u_villager_english__mine2", "u_villager_english_b", "u_villager_ethiopians", "u_villager_ethiopians__build1", "u_villager_ethiopians__build2", "u_villager_ethiopians__chop1", "u_villager_ethiopians__chop2", "u_villager_ethiopians__farm1", "u_villager_ethiopians__farm2", "u_villager_ethiopians__mine1", "u_villager_ethiopians__mine2", "u_villager_ethiopians_b", "u_villager_french", "u_villager_french__build1", "u_villager_french__build2", "u_villager_french__chop1", "u_villager_french__chop2", "u_villager_french__farm1", "u_villager_french__farm2", "u_villager_french__mine1", "u_villager_french__mine2", "u_villager_french_b", "u_villager_germans", "u_villager_germans__build1", "u_villager_germans__build2", "u_villager_germans__chop1", "u_villager_germans__chop2", "u_villager_germans__farm1", "u_villager_germans__farm2", "u_villager_germans__mine1", "u_villager_germans__mine2", "u_villager_germans_b", "u_villager_japanese", "u_villager_japanese__build1", "u_villager_japanese__build2", "u_villager_japanese__chop1", "u_villager_japanese__chop2", "u_villager_japanese__farm1", "u_villager_japanese__farm2", "u_villager_japanese__mine1", "u_villager_japanese__mine2", "u_villager_japanese_b", "u_villager_koreans", "u_villager_koreans__build1", "u_villager_koreans__build2", "u_villager_koreans__chop1", "u_villager_koreans__chop2", "u_villager_koreans__farm1", "u_villager_koreans__farm2", "u_villager_koreans__mine1", "u_villager_koreans__mine2", "u_villager_koreans_b", "u_villager_malians", "u_villager_malians__build1", "u_villager_malians__build2", "u_villager_malians__chop1", "u_villager_malians__chop2", "u_villager_malians__farm1", "u_villager_malians__farm2", "u_villager_malians__mine1", "u_villager_malians__mine2", "u_villager_malians_b", "u_villager_mongols", "u_villager_mongols__build1", "u_villager_mongols__build2", "u_villager_mongols__chop1", "u_villager_mongols__chop2", "u_villager_mongols__farm1", "u_villager_mongols__farm2", "u_villager_mongols__mine1", "u_villager_mongols__mine2", "u_villager_mongols_b", "u_villager_ottomans", "u_villager_ottomans__build1", "u_villager_ottomans__build2", "u_villager_ottomans__chop1", "u_villager_ottomans__chop2", "u_villager_ottomans__farm1", "u_villager_ottomans__farm2", "u_villager_ottomans__mine1", "u_villager_ottomans__mine2", "u_villager_ottomans_b", "u_villager_persians", "u_villager_persians__build1", "u_villager_persians__build2", "u_villager_persians__chop1", "u_villager_persians__chop2", "u_villager_persians__farm1", "u_villager_persians__farm2", "u_villager_persians__mine1", "u_villager_persians__mine2", "u_villager_persians_b", "u_villager_poles", "u_villager_poles__build1", "u_villager_poles__build2", "u_villager_poles__chop1", "u_villager_poles__chop2", "u_villager_poles__farm1", "u_villager_poles__farm2", "u_villager_poles__mine1", "u_villager_poles__mine2", "u_villager_poles_b", "u_villager_rus", "u_villager_rus__build1", "u_villager_rus__build2", "u_villager_rus__chop1", "u_villager_rus__chop2", "u_villager_rus__farm1", "u_villager_rus__farm2", "u_villager_rus__mine1", "u_villager_rus__mine2", "u_villager_rus_b", "u_villager_saracens", "u_villager_saracens__build1", "u_villager_saracens__build2", "u_villager_saracens__chop1", "u_villager_saracens__chop2", "u_villager_saracens__farm1", "u_villager_saracens__farm2", "u_villager_saracens__mine1", "u_villager_saracens__mine2", "u_villager_saracens_b", "u_villager_scots", "u_villager_scots__build1", "u_villager_scots__build2", "u_villager_scots__chop1", "u_villager_scots__chop2", "u_villager_scots__farm1", "u_villager_scots__farm2", "u_villager_scots__mine1", "u_villager_scots__mine2", "u_villager_scots_b", "u_villager_vikings", "u_villager_vikings__build1", "u_villager_vikings__build2", "u_villager_vikings__chop1", "u_villager_vikings__chop2", "u_villager_vikings__farm1", "u_villager_vikings__farm2", "u_villager_vikings__mine1", "u_villager_vikings__mine2", "u_villager_vikings_b", "u_wagon", "u_wagon_b", "u_wagon_e2", "u_wagon_e2_b", "u_wagon_e3", "u_wagon_e3_b", "u_woad", "u_woad__atk1", "u_woad__atk2", "u_woad_b", "u_xbow_africa", "u_xbow_africa__draw", "u_xbow_africa_b", "u_xbow_east", "u_xbow_east__draw", "u_xbow_east_b", "u_xbow_mid", "u_xbow_mid__draw", "u_xbow_mid_b", "u_xbow_norse", "u_xbow_norse__draw", "u_xbow_norse_b", "u_xbow_west", "u_xbow_west__draw", "u_xbow_west_b"];
const ARTMETA={"a_bandit":0.974,"a_boar":0.954,"a_deer":0.751,"a_sheep":0.969,"a_wolf":0.979,"u_aagun":0.9,"u_aagun_b":0.9,"u_archer_east":0.965,"u_archer_east_b":0.97,"u_archer_mid":0.99,"u_archer_mid_b":0.985,"u_archer_norse":0.983,"u_archer_norse_b":0.977,"u_archer_west":0.967,"u_archer_west_b":0.982,"u_armcar":0.88,"u_armcar_b":0.88,"u_arquebus":0.96,"u_arquebus_b":0.988,"u_artillery":0.979,"u_artillery_b":0.885,"u_atrain":0.95,"u_atrain_b":0.95,"u_awagon":0.95,"u_awagon_b":0.95,"u_bazooka":0.98,"u_bazooka_b":0.988,"u_berserker":0.983,"u_berserker_b":0.977,"u_biplane":0.961,"u_biplane_b":0.977,"u_bombard":0.933,"u_bombard_b":0.929,"u_bomber":0.836,"u_bomber_b":0.926,"u_carrack":0.836,"u_carrack_b":0.837,"u_carrier":0.8,"u_carrier_b":0.8,"u_cataphract":0.776,"u_cataphract_b":0.778,"u_cavalier_east":0.769,"u_cavalier_east_b":0.844,"u_cavalier_mid":0.759,"u_cavalier_mid_b":0.752,"u_cavalier_norse":0.716,"u_cavalier_norse_b":0.721,"u_cavalier_west":0.811,"u_cavalier_west_b":0.687,"u_champ_east":0.892,"u_champ_east_b":0.844,"u_champ_mid":0.887,"u_champ_mid_b":0.933,"u_champ_norse":0.885,"u_champ_norse_b":0.966,"u_champ_west":0.97,"u_champ_west_b":0.953,"u_chukonu":0.951,"u_chukonu_b":0.961,"u_commando":0.98,"u_commando_b":0.969,"u_cuirassier":0.768,"u_cuirassier_b":0.86,"u_demoship":0.849,"u_demoship_b":0.893,"u_destroyer":0.86,"u_destroyer_b":0.86,"u_dragoon":0.861,"u_dragoon_b":0.962,"u_dreadnought":0.961,"u_dreadnought_b":0.66,"u_druzhina":0.931,"u_druzhina_b":0.942,"u_elitearcher_east":0.936,"u_elitearcher_east_b":0.913,"u_elitearcher_mid":0.936,"u_elitearcher_mid_b":0.94,"u_elitearcher_norse":0.958,"u_elitearcher_norse_b":0.971,"u_elitearcher_west":0.98,"u_elitearcher_west_b":0.97,"u_engineer":0.985,"u_engineer_b":0.987,"u_fieldgun":0.812,"u_fieldgun_b":0.937,"u_fighter":0.883,"u_fighter_b":0.88,"u_fireship":0.837,"u_fireship_b":0.949,"u_fishboat":0.944,"u_fishboat_b":0.941,"u_fishboat_e2":0.85,"u_fishboat_e2_b":0.85,"u_fishboat_e3":0.902,"u_fishboat_e3_b":0.85,"u_flatcar":0.917,"u_flatcar_b":0.926,"u_flatcar_e3":0.971,"u_flatcar_e3_b":0.929,"u_galley":0.876,"u_galley_b":0.916,"u_gatling":0.95,"u_gatling_b":0.932,"u_gendarme":0.806,"u_gendarme_b":0.849,"u_h_byzantines":0.843,"u_h_byzantines_b":0.876,"u_h_byzantines_e1":0.895,"u_h_byzantines_e1_b":0.898,"u_h_byzantines_e2":0.898,"u_h_byzantines_e2_b":0.918,"u_h_byzantines_e3":0.84,"u_h_byzantines_e3_b":0.8,"u_h_castilians":0.894,"u_h_castilians_b":0.9,"u_h_castilians_e1":0.863,"u_h_castilians_e1_b":0.863,"u_h_castilians_e2":0.941,"u_h_castilians_e2_b":0.949,"u_h_castilians_e3":0.8,"u_h_castilians_e3_b":0.832,"u_h_celts":0.984,"u_h_celts_b":0.975,"u_h_celts_e1":0.992,"u_h_celts_e1_b":0.996,"u_h_celts_e2":0.992,"u_h_celts_e2_b":0.996,"u_h_celts_e3":0.992,"u_h_celts_e3_b":0.996,"u_h_chinese":0.844,"u_h_chinese_b":0.848,"u_h_chinese_e1":0.898,"u_h_chinese_e1_b":0.926,"u_h_chinese_e2":0.953,"u_h_chinese_e2_b":0.965,"u_h_chinese_e3":0.992,"u_h_chinese_e3_b":0.98,"u_h_english":0.805,"u_h_english_b":0.908,"u_h_english_e1":0.977,"u_h_english_e1_b":0.883,"u_h_english_e2":0.969,"u_h_english_e2_b":0.965,"u_h_english_e3":0.852,"u_h_english_e3_b":0.827,"u_h_ethiopians_e1":0.941,"u_h_ethiopians_e1_b":0.953,"u_h_ethiopians_e2":0.973,"u_h_ethiopians_e2_b":0.977,"u_h_ethiopians_e3":0.988,"u_h_ethiopians_e3_b":0.984,"u_h_french":0.869,"u_h_french_b":0.885,"u_h_french_e1":0.969,"u_h_french_e1_b":0.984,"u_h_french_e2":0.945,"u_h_french_e2_b":0.973,"u_h_french_e3":0.832,"u_h_french_e3_b":0.8,"u_h_germans":0.872,"u_h_germans_b":0.91,"u_h_germans_e1":0.98,"u_h_germans_e1_b":0.98,"u_h_germans_e2":0.883,"u_h_germans_e2_b":0.957,"u_h_germans_e3":0.8,"u_h_germans_e3_b":0.805,"u_h_japanese":0.869,"u_h_japanese_b":0.785,"u_h_japanese_e1":0.93,"u_h_japanese_e1_b":0.918,"u_h_japanese_e2":0.992,"u_h_japanese_e2_b":0.992,"u_h_japanese_e3":0.992,"u_h_japanese_e3_b":0.992,"u_h_koreans":0.917,"u_h_koreans_b":0.912,"u_h_koreans_e1":0.887,"u_h_koreans_e1_b":0.875,"u_h_koreans_e2":0.941,"u_h_koreans_e2_b":0.949,"u_h_koreans_e3":0.992,"u_h_koreans_e3_b":0.992,"u_h_malians_e1":0.848,"u_h_malians_e1_b":0.848,"u_h_malians_e2":0.883,"u_h_malians_e2_b":0.926,"u_h_malians_e3":0.835,"u_h_malians_e3_b":0.8,"u_h_mongols_e1":0.859,"u_h_mongols_e1_b":0.93,"u_h_mongols_e2":0.852,"u_h_mongols_e2_b":0.836,"u_h_mongols_e3":0.824,"u_h_mongols_e3_b":0.8,"u_h_ottomans":0.807,"u_h_ottomans_b":0.939,"u_h_ottomans_e1":0.914,"u_h_ottomans_e1_b":0.93,"u_h_ottomans_e2":0.871,"u_h_ottomans_e2_b":0.887,"u_h_ottomans_e3":0.805,"u_h_ottomans_e3_b":0.801,"u_h_persians":0.798,"u_h_persians_b":0.874,"u_h_persians_e1":0.843,"u_h_persians_e1_b":0.906,"u_h_persians_e2":0.812,"u_h_persians_e2_b":0.848,"u_h_persians_e3":0.82,"u_h_persians_e3_b":0.816,"u_h_poles":0.887,"u_h_poles_b":0.89,"u_h_poles_e1":0.82,"u_h_poles_e1_b":0.855,"u_h_poles_e2":0.863,"u_h_poles_e2_b":0.973,"u_h_poles_e3":0.844,"u_h_poles_e3_b":0.824,"u_h_rus":0.828,"u_h_rus_b":0.761,"u_h_rus_e1":0.957,"u_h_rus_e1_b":0.973,"u_h_rus_e2":0.898,"u_h_rus_e2_b":0.891,"u_h_rus_e3":0.8,"u_h_rus_e3_b":0.8,"u_h_saracens":0.846,"u_h_saracens_b":0.932,"u_h_saracens_e1":0.867,"u_h_saracens_e1_b":0.977,"u_h_saracens_e2":0.933,"u_h_saracens_e2_b":0.855,"u_h_saracens_e3":0.879,"u_h_saracens_e3_b":0.84,"u_h_scots":0.957,"u_h_scots_b":0.968,"u_h_scots_e1":0.988,"u_h_scots_e1_b":0.988,"u_h_scots_e2":0.973,"u_h_scots_e2_b":0.969,"u_h_scots_e3":0.992,"u_h_scots_e3_b":0.992,"u_h_vikings":0.893,"u_h_vikings_b":0.974,"u_h_vikings_e1":0.977,"u_h_vikings_e1_b":0.984,"u_h_vikings_e2":0.992,"u_h_vikings_e2_b":0.992,"u_h_vikings_e3":0.984,"u_h_vikings_e3_b":0.953,"u_halberd_east":0.899,"u_halberd_east_b":0.798,"u_halberd_mid":0.881,"u_halberd_mid_b":0.865,"u_halberd_norse":0.971,"u_halberd_norse_b":0.964,"u_halberd_west":0.918,"u_halberd_west_b":0.871,"u_heli":0.9,"u_heli_b":0.9,"u_highlander":0.945,"u_highlander_b":0.937,"u_howitzer":0.949,"u_howitzer_b":0.926,"u_hussar":0.95,"u_hussar_b":0.937,"u_hwarang":0.818,"u_hwarang_b":0.847,"u_ifv":0.88,"u_ifv_b":0.88,"u_infantry":0.977,"u_infantry_b":0.98,"u_ironclad":0.905,"u_ironclad_b":0.753,"u_janissary":0.992,"u_janissary_b":0.935,"u_jet":0.85,"u_jet_b":0.85,"u_jinete":0.902,"u_jinete_b":0.823,"u_king_e2":0.98,"u_king_e2_b":0.992,"u_king_e3":0.988,"u_king_e3_b":0.992,"u_king_east":0.943,"u_king_east_b":0.95,"u_king_mid":0.97,"u_king_mid_b":0.969,"u_king_norse":0.971,"u_king_norse_b":0.983,"u_king_west":0.977,"u_king_west_b":0.97,"u_knight_east":0.85,"u_knight_east_b":0.816,"u_knight_mid":0.831,"u_knight_mid_b":0.835,"u_knight_norse":0.765,"u_knight_norse_b":0.638,"u_knight_west":0.823,"u_knight_west_b":0.729,"u_landsknecht":0.882,"u_landsknecht_b":0.971,"u_lightcav_east":0.818,"u_lightcav_east_b":0.858,"u_lightcav_mid":0.85,"u_lightcav_mid_b":0.874,"u_lightcav_norse":0.885,"u_lightcav_norse_b":0.867,"u_lightcav_west":0.909,"u_lightcav_west_b":0.868,"u_longbow":0.828,"u_longbow_b":0.843,"u_longsword_east":0.93,"u_longsword_east_b":0.922,"u_longsword_mid":0.931,"u_longsword_mid_b":0.953,"u_longsword_norse":0.949,"u_longsword_norse_b":0.967,"u_longsword_west":0.961,"u_longsword_west_b":0.969,"u_mameluke":0.838,"u_mameluke_b":0.858,"u_manatarms_east":0.93,"u_manatarms_east_b":0.926,"u_manatarms_mid":0.934,"u_manatarms_mid_b":0.947,"u_manatarms_norse":0.946,"u_manatarms_norse_b":0.969,"u_manatarms_west":0.951,"u_manatarms_west_b":0.975,"u_mangonel":0.785,"u_marine":0.984,"u_marine_b":0.992,"u_mbt":0.85,"u_mbt_b":0.85,"u_merchant":0.884,"u_merchant_b":0.914,"u_merchant_e2":0.85,"u_merchant_e2_b":0.85,"u_merchant_e3":0.895,"u_merchant_e3_b":0.906,"u_mgun":0.918,"u_mgun_b":0.984,"u_militia":0.942,"u_militia_east":0.955,"u_militia_east_b":0.977,"u_militia_mid":0.982,"u_militia_mid_b":0.985,"u_militia_norse":0.945,"u_militia_norse_b":0.972,"u_militia_west":0.942,"u_militia_west_b":0.984,"u_monk_e2":0.996,"u_monk_e2_b":0.984,"u_monk_e3":0.988,"u_monk_e3_b":0.992,"u_monk_east":0.944,"u_monk_east_b":0.912,"u_monk_mid":0.984,"u_monk_mid_b":0.984,"u_monk_norse":0.976,"u_monk_norse_b":0.982,"u_monk_west":0.982,"u_monk_west_b":0.982,"u_mtank":0.816,"u_mtank_b":0.816,"u_musketeer":0.73,"u_musketeer_b":0.795,"u_paladin_east":0.821,"u_paladin_east_b":0.815,"u_paladin_mid":0.831,"u_paladin_mid_b":0.858,"u_paladin_norse":0.814,"u_paladin_norse_b":0.751,"u_paladin_west":0.849,"u_paladin_west_b":0.807,"u_pikeman_east":0.751,"u_pikeman_east_b":0.694,"u_pikeman_mid":0.7,"u_pikeman_mid_b":0.706,"u_pikeman_norse":0.611,"u_pikeman_norse_b":0.669,"u_pikeman_west":0.561,"u_pikeman_west_b":0.561,"u_railcar":0.965,"u_railcar_b":0.972,"u_railgun":0.95,"u_railgun_b":0.95,"u_ram":0.951,"u_ram_b":0.904,"u_rifleman":0.986,"u_rifleman_b":0.993,"u_rocket":0.937,"u_rocket_b":0.957,"u_samurai":0.944,"u_samurai_b":0.969,"u_savaran":0.774,"u_savaran_b":0.763,"u_scout_east":0.872,"u_scout_east_b":0.943,"u_scout_mid":0.868,"u_scout_mid_b":0.908,"u_scout_norse":0.912,"u_scout_norse_b":0.791,"u_scout_west":0.899,"u_scout_west_b":0.914,"u_shipline":0.827,"u_shipline_b":0.888,"u_smg":0.984,"u_smg_b":0.992,"u_sniper":0.992,"u_sniper_b":0.945,"u_spear_east":0.859,"u_spear_east_b":0.863,"u_spear_mid":0.883,"u_spear_mid_b":0.789,"u_spear_norse":0.828,"u_spear_norse_b":0.894,"u_spear_west":0.812,"u_spear_west_b":0.84,"u_spg":0.8,"u_spg_b":0.8,"u_spy":0.975,"u_spy_b":0.983,"u_spy_e2":0.988,"u_spy_e2_b":0.988,"u_spy_e3":0.976,"u_spy_e3_b":0.992,"u_stower":0.965,"u_stower_b":0.908,"u_submarine":0.941,"u_submarine_b":0.957,"u_tank":0.828,"u_tank_b":0.844,"u_torpboat":0.88,"u_torpboat_b":0.88,"u_trader":0.93,"u_trader_b":0.864,"u_trader_e2":0.969,"u_trader_e2_b":0.965,"u_trader_e3":0.965,"u_trader_e3_b":0.961,"u_train":0.955,"u_train_b":0.765,"u_train_e3":0.959,"u_train_e3_b":0.98,"u_transport":0.85,"u_transport_b":0.9,"u_treb":0.767,"u_treb_b":0.726,"u_villager_byzantines":0.941,"u_villager_byzantines_b":0.949,"u_villager_castilians":0.972,"u_villager_castilians_b":0.972,"u_villager_celts":0.977,"u_villager_celts_b":0.981,"u_villager_chinese":0.954,"u_villager_chinese_b":0.967,"u_villager_e1":0.992,"u_villager_e1_b":0.996,"u_villager_e2":0.988,"u_villager_e2_b":0.996,"u_villager_e3":0.988,"u_villager_e3_b":0.992,"u_villager_english":0.984,"u_villager_english_b":0.988,"u_villager_french":0.984,"u_villager_french_b":0.987,"u_villager_germans":0.983,"u_villager_germans_b":0.993,"u_villager_japanese":0.972,"u_villager_japanese_b":0.981,"u_villager_koreans":0.968,"u_villager_koreans_b":0.97,"u_villager_ottomans":0.986,"u_villager_ottomans_b":0.989,"u_villager_persians":0.98,"u_villager_persians_b":0.98,"u_villager_poles":0.975,"u_villager_poles_b":0.97,"u_villager_rus":0.98,"u_villager_rus_b":0.989,"u_villager_saracens":0.988,"u_villager_saracens_b":0.985,"u_villager_scots":0.973,"u_villager_scots_b":0.977,"u_villager_vikings":0.98,"u_villager_vikings_b":0.982,"u_wagon":0.973,"u_wagon_b":0.934,"u_wagon_e2":0.93,"u_wagon_e2_b":0.93,"u_wagon_e3":0.93,"u_wagon_e3_b":0.93,"u_woad":0.98,"u_woad_b":0.983,"u_xbow_east":0.956,"u_xbow_east_b":0.982,"u_xbow_mid":0.978,"u_xbow_mid_b":0.984,"u_xbow_norse":0.956,"u_xbow_norse_b":0.957,"u_xbow_west":0.979,"u_xbow_west_b":0.974,"u_cog":0.88,"u_cog_b":0.88,"u_cog_e2":0.88,"u_cog_e2_b":0.88,"u_cog_e3":0.88,"u_cog_e3_b":0.88};
const FRAMEMETA={"u_villager_english__chop1": [-15.9, -58.9], "u_villager_english__chop2": [-12.6, 14.2], "u_villager_english__mine2": [-25.4, 39.3], "u_villager_english__mine1": [-9.2, -109.3], "u_villager_english__build1": [-17.3, -77.5], "u_villager_english__farm1": [-2.6, -90.3], "u_villager_english__build2": [-2.6, 3.3], "u_villager_french__chop1": [-12.5, -81.2], "u_villager_english__farm2": [-1.6, 30.8], "u_villager_french__chop2": [-84.7, 20.4], "u_villager_french__mine2": [-13.5, 31.7], "u_villager_french__mine1": [-11.6, -126.8], "u_villager_french__build2": [-17.8, -19.1], "u_villager_french__farm1": [-25.8, -100.2], "u_villager_french__farm2": [-5.4, 14.7], "u_villager_germans__chop1": [-8.4, -38.2], "u_villager_french__build1": [-24.4, -92.2], "u_villager_germans__chop2": [-15.5, 15.9], "u_villager_germans__mine1": [-17.9, -101.9], "u_villager_germans__mine2": [-19.8, 31.1], "u_villager_germans__build1": [9.2, -81.5], "u_villager_germans__build2": [0.2, 5.4], "u_villager_germans__farm1": [0.7, -85.3], "u_villager_castilians__chop1": [-0.9, -71.8], "u_villager_germans__farm2": [-11.7, 51.0], "u_villager_castilians__chop2": [9.5, 9.4], "u_villager_castilians__mine1": [7.2, -86.0], "u_villager_castilians__mine2": [-22.8, 23.7], "u_villager_castilians__build1": [-3.8, -64.7], "u_villager_castilians__build2": [3.8, -20.5], "u_villager_castilians__farm1": [-22.3, -86.0], "u_villager_castilians__farm2": [-7.1, 29.9], "u_villager_poles__chop2": [-52.4, 2.8], "u_villager_poles__mine1": [7.2, -113.1], "u_villager_poles__chop1": [-9.4, -72.5], "u_villager_poles__mine2": [-12.2, 35.4], "u_villager_poles__build1": [-1.3, -82.4], "u_villager_poles__build2": [-14.1, 10.3], "u_villager_poles__farm1": [-32.6, -92.8], "u_villager_poles__farm2": [5.3, 16.5], "u_villager_vikings__chop1": [-22.0, -80.4], "u_villager_vikings__chop2": [-26.2, 4.6], "u_villager_vikings__mine1": [-7.2, -100.9], "u_villager_vikings__mine2": [-37.2, -8.2], "u_villager_vikings__build1": [-13.4, -65.2], "u_villager_vikings__build2": [-14.8, -0.2], "u_villager_vikings__farm1": [-7.7, -113.2], "u_villager_vikings__farm2": [-19.1, 13.6], "u_villager_celts__chop1": [-3.4, -49.5], "u_villager_celts__chop2": [-35.7, 1.7], "u_villager_celts__mine1": [16.1, -100.4], "u_villager_celts__mine2": [-23.8, 34.0], "u_villager_celts__build1": [-3.9, -79.9], "u_villager_celts__build2": [-13.9, -23.4], "u_villager_celts__farm2": [-33.3, 13.1], "u_villager_scots__chop1": [-20.5, -83.7], "u_villager_celts__farm1": [-13.4, -95.1], "u_villager_scots__chop2": [-73.2, 18.0], "u_villager_scots__mine1": [-2.0, -107.9], "u_villager_scots__build1": [-6.7, -90.8], "u_villager_scots__mine2": [-30.0, 23.7], "u_villager_scots__build2": [1.8, 1.8], "u_villager_scots__farm1": [-10.5, -88.9], "u_villager_scots__farm2": [10.4, 15.1], "u_villager_rus__chop1": [-17.0, -46.6], "u_villager_rus__chop2": [-21.3, 11.1], "u_villager_rus__mine1": [-4.7, -106.2], "u_villager_rus__build1": [-18.5, -94.9], "u_villager_rus__mine2": [-27.0, 20.6], "u_villager_rus__build2": [-18.0, -17.3], "u_villager_rus__farm2": [-8.1, 36.2], "u_villager_rus__farm1": [3.8, -100.1], "u_villager_japanese__chop1": [-17.4, -63.8], "u_villager_japanese__chop2": [-18.8, 15.0], "u_villager_japanese__mine1": [-3.6, -136.0], "u_villager_japanese__mine2": [-23.5, 26.4], "u_villager_japanese__build1": [2.1, -66.6], "u_villager_japanese__farm1": [-1.7, -88.0], "u_villager_japanese__build2": [-3.1, 9.8], "u_villager_japanese__farm2": [6.4, 23.1], "u_villager_chinese__chop1": [-22.5, -86.6], "u_villager_chinese__mine1": [11.2, -92.8], "u_villager_chinese__mine2": [-39.1, 19.3], "u_villager_chinese__build1": [-9.2, -69.5], "u_villager_chinese__build2": [-16.3, -17.7], "u_villager_chinese__chop2": [-13.0, 11.2], "u_villager_chinese__farm1": [-2.5, -86.1], "u_villager_chinese__farm2": [2.2, 34.0], "u_villager_koreans__chop2": [-5.2, 22.2], "u_villager_koreans__mine1": [-0.0, -82.8], "u_villager_koreans__build1": [-8.6, -28.2], "u_villager_koreans__chop1": [-25.7, -66.6], "u_villager_koreans__mine2": [-17.1, 34.0], "u_villager_koreans__build2": [-1.9, 8.9], "u_villager_koreans__farm1": [7.1, -121.7], "u_villager_koreans__farm2": [-1.4, 10.8], "u_villager_mongols__chop1": [-15.7, -83.5], "u_villager_mongols__chop2": [-11.4, 4.8], "u_villager_mongols__mine1": [-9.0, -108.2], "u_villager_mongols__mine2": [-16.1, 33.3], "u_villager_mongols__build1": [-16.6, -75.5], "u_villager_mongols__build2": [-7.1, -5.2], "u_villager_mongols__farm1": [-0.5, -86.4], "u_villager_mongols__farm2": [-8.6, 27.6], "u_villager_byzantines__chop1": [-11.3, -75.9], "u_villager_byzantines__chop2": [-67.3, 28.5], "u_villager_byzantines__mine1": [6.3, -85.4], "u_villager_byzantines__mine2": [-41.7, 53.2], "u_villager_byzantines__build1": [-4.1, -81.2], "u_villager_byzantines__build2": [-19.8, -6.6], "u_villager_byzantines__farm1": [-11.3, -59.3], "u_villager_byzantines__farm2": [-18.9, -5.7], "u_villager_saracens__chop1": [-16.5, -70.0], "u_villager_saracens__chop2": [-17.0, 10.3], "u_villager_saracens__build1": [-17.0, -82.3], "u_villager_saracens__mine1": [0.1, -108.4], "u_villager_saracens__build2": [6.2, 1.7], "u_villager_saracens__mine2": [-37.0, 50.2], "u_villager_saracens__farm1": [-4.7, -102.7], "u_villager_saracens__farm2": [-7.5, 11.2], "u_villager_ottomans__chop2": [-19.0, 7.8], "u_villager_ottomans__chop1": [-20.4, -94.8], "u_villager_ottomans__mine1": [11.9, -105.2], "u_villager_ottomans__mine2": [-8.1, 44.9], "u_villager_ottomans__build1": [-2.9, -56.3], "u_villager_ottomans__build2": [4.3, -16.4], "u_villager_ottomans__farm1": [-2.4, -95.2], "u_villager_ottomans__farm2": [-0.0, 17.3], "u_villager_persians__chop1": [-26.6, -107.0], "u_villager_persians__chop2": [-28.5, 17.4], "u_villager_persians__mine1": [3.7, -87.5], "u_villager_persians__mine2": [-16.7, 21.7], "u_villager_persians__build1": [-18.1, -79.4], "u_villager_persians__build2": [0.9, 0.3], "u_villager_persians__farm2": [-4.8, 19.8], "u_villager_persians__farm1": [-2.9, -68.5], "u_villager_malians__chop1": [-25.8, -79.4], "u_villager_malians__chop2": [-2.0, 9.9], "u_villager_malians__mine2": [-22.0, 47.4], "u_villager_malians__mine1": [-6.8, -110.7], "u_villager_malians__build1": [-14.4, -70.4], "u_villager_malians__build2": [-15.8, 2.3], "u_villager_malians__farm1": [-10.1, -119.8], "u_villager_ethiopians__chop1": [-26.3, -72.0], "u_villager_malians__farm2": [-8.7, 11.3], "u_villager_ethiopians__chop2": [-22.0, 0.7], "u_villager_ethiopians__mine1": [-11.1, -107.6], "u_villager_ethiopians__mine2": [-32.0, 24.9], "u_villager_ethiopians__build2": [2.7, 12.1], "u_villager_ethiopians__build1": [-16.3, -69.6], "u_villager_ethiopians__farm1": [-2.1, -110.9], "u_villager_ethiopians__farm2": [-8.3, 50.1], "u_champ_africa__atk1": [-21.7, -94.6], "u_champ_africa__atk2": [-21.2, 4.2], "u_berserker__atk1": [-3.6, -56.7], "u_berserker__atk2": [-79.6, 1.7], "u_champ_east__atk1": [-7.3, -51.1], "u_champ_norse__atk2": [6.5, 4.2], "u_champ_mid__atk2": [30.6, 1.2], "u_champ_east__atk2": [-31.9, 10.4], "u_champ_norse__atk1": [-4.9, -61.8], "u_champ_mid__atk1": [24.4, -19.2], "u_druzhina__atk2": [-106.9, 0.7], "u_gbeto__atk1": [5.7, -50.5], "u_champ_west__atk1": [0.7, -106.5], "u_druzhina__atk1": [-41.2, 3.1], "u_champ_west__atk2": [-9.8, 7.9], "u_h_celts__atk1": [-19.4, -63.8], "u_h_celts__atk2": [-23.2, 7.4], "u_gbeto__atk2": [-71.7, 5.1], "u_h_chinese__atk2": [-4.9, 35.4], "u_h_chinese__atk1": [-27.6, -27.5], "u_h_ethiopians__atk1": [-49.2, -71.1], "u_h_ethiopians__atk2": [-7.6, -12.5], "u_h_japanese__atk1": [5.5, -22.5], "u_h_japanese__atk2": [-80.0, -0.2], "u_h_koreans__atk1": [3.3, -48.9], "u_h_koreans__atk2": [-80.3, -6.2], "u_h_scots__atk1": [8.8, -84.7], "u_h_scots__atk2": [-65.3, 3.2], "u_h_vikings__atk1": [2.0, -74.7], "u_h_vikings__atk2": [-41.2, 10.3], "u_halberd_africa__atk2": [-139.8, 50.7], "u_halberd_east__atk1": [-31.5, 15.0], "u_halberd_east__atk2": [-25.8, 13.5], "u_halberd_mid__atk1": [-67.9, 26.0], "u_halberd_africa__atk1": [-19.2, 2.7], "u_halberd_mid__atk2": [-138.2, 2.2], "u_halberd_norse__atk1": [-8.9, -1.9], "u_halberd_norse__atk2": [-11.7, -14.2], "u_halberd_west__atk1": [-41.4, 7.9], "u_halberd_west__atk2": [-55.2, 8.4], "u_highlander__atk1": [-4.3, -37.7], "u_highlander__atk2": [0.4, 9.3], "u_king_africa__atk1": [-16.1, -24.8], "u_king_africa__atk2": [-43.1, -26.7], "u_king_east__atk2": [17.4, 13.0], "u_king_east__atk1": [17.8, -24.0], "u_king_mid__atk1": [-17.9, -12.8], "u_king_mid__atk2": [-97.1, 9.5], "u_king_norse__atk2": [-96.7, 3.7], "u_king_norse__atk1": [-17.8, -53.2], "u_king_steppe__atk1": [9.2, -26.7], "u_king_steppe__atk2": [-13.6, -14.4], "u_king_west__atk1": [-9.5, -59.2], "u_landsknecht__atk1": [24.8, -57.5], "u_landsknecht__atk2": [55.2, 28.9], "u_king_west__atk2": [-35.1, 5.1], "u_longsword_africa__atk1": [-33.9, -89.7], "u_longsword_africa__atk2": [0.3, 10.0], "u_longsword_east__atk1": [-36.0, -49.5], "u_longsword_east__atk2": [-11.8, 17.9], "u_longsword_mid__atk1": [3.2, -28.2], "u_longsword_mid__atk2": [-43.4, 10.3], "u_longsword_norse__atk1": [-37.4, -65.8], "u_longsword_norse__atk2": [-17.9, 10.2], "u_longsword_west__atk1": [-20.8, -30.3], "u_longsword_west__atk2": [-126.7, 5.3], "u_manatarms_africa__atk1": [-4.7, -62.5], "u_manatarms_africa__atk2": [-23.2, -0.2], "u_manatarms_east__atk2": [-58.8, 4.2], "u_manatarms_mid__atk1": [16.0, -28.2], "u_manatarms_mid__atk2": [23.2, 10.3], "u_manatarms_norse__atk1": [3.5, -54.4], "u_manatarms_norse__atk2": [25.4, 4.5], "u_manatarms_west__atk2": [3.0, 4.7], "u_militia__atk1": [29.9, -59.9], "u_manatarms_west__atk1": [-24.5, -64.2], "u_militia__atk2": [-66.6, 0.9], "u_manatarms_east__atk1": [17.6, -52.8], "u_militia_africa__atk1": [16.8, -13.9], "u_militia_africa__atk2": [19.7, 11.7], "u_militia_east__atk2": [-3.0, 0.3], "u_militia_east__atk1": [-23.5, -28.7], "u_militia_mid__atk1": [10.8, -61.7], "u_militia_mid__atk2": [18.9, 1.4], "u_militia_norse__atk2": [-6.2, 4.2], "u_militia_steppe__atk1": [1.8, -86.6], "u_militia_norse__atk1": [-5.2, -41.7], "u_militia_west__atk1": [25.1, -52.3], "u_militia_steppe__atk2": [24.1, 6.0], "u_militia_west__atk2": [-43.8, 1.8], "u_pikeman_africa__atk1": [-3.8, 4.6], "u_pikeman_africa__atk2": [-48.8, -3.5], "u_pikeman_east__atk1": [-56.5, 9.6], "u_pikeman_east__atk2": [-60.3, 26.3], "u_pikeman_mid__atk1": [-59.4, 56.4], "u_pikeman_mid__atk2": [-140.6, 82.5], "u_pikeman_norse__atk1": [-33.1, 65.0], "u_pikeman_norse__atk2": [-37.4, 58.8], "u_pikeman_west__atk1": [-35.7, 112.3], "u_pikeman_west__atk2": [-78.0, 95.7], "u_samurai__atk1": [-23.6, -25.4], "u_samurai__atk2": [-8.4, 7.4], "u_shotel__atk1": [9.9, -26.4], "u_shotel__atk2": [9.4, 1.2], "u_spear_africa__atk1": [-35.0, -0.6], "u_spear_africa__atk2": [-35.5, -21.5], "u_spear_east__atk1": [-60.8, -12.9], "u_spear_east__atk2": [-41.8, 24.1], "u_spear_mid__atk2": [-124.8, 17.4], "u_spear_mid__atk1": [-37.4, -14.9], "u_spear_norse__atk1": [-48.0, 36.3], "u_spear_norse__atk2": [-10.0, 43.0], "u_spear_steppe__atk2": [-32.7, 6.5], "u_spear_steppe__atk1": [-30.3, -3.0], "u_spear_west__atk1": [-37.9, 45.6], "u_spear_west__atk2": [-112.5, 4.8], "u_spy__atk1": [-10.2, -22.0], "u_spy__atk2": [-9.7, 4.6], "u_woad__atk1": [12.9, -28.2], "u_woad__atk2": [14.8, -30.6], "u_cataphract__atk2": [-0.1, 17.4], "u_cavalier_africa__atk1": [-16.6, -24.9], "u_cavalier_africa__atk2": [-2.4, -30.2], "u_cataphract__atk1": [-1.5, -67.6], "u_cavalier_east__atk1": [-25.1, -54.4], "u_cavalier_mid__atk1": [-4.4, -45.6], "u_cavalier_mid__atk2": [-3.0, 6.9], "u_cavalier_norse__atk1": [-10.9, -29.0], "u_cavalier_norse__atk2": [0.9, 24.9], "u_cavalier_east__atk2": [1.5, 3.1], "u_cavalier_steppe__atk1": [-18.1, -78.7], "u_cavalier_steppe__atk2": [0.9, -7.3], "u_cavalier_west__atk1": [0.2, -20.5], "u_cavalier_west__atk2": [-8.7, -4.4], "u_gendarme__atk1": [-20.0, -2.5], "u_gendarme__atk2": [0.4, 45.4], "u_h_byzantines__atk1": [-6.4, -64.5], "u_h_byzantines__atk2": [-2.6, 2.7], "u_h_castilians__atk1": [3.4, -88.6], "u_h_castilians__atk2": [3.4, 0.8], "u_h_english__atk1": [3.6, -28.5], "u_h_french__atk1": [-7.0, -1.1], "u_h_french__atk2": [9.2, 88.2], "u_h_germans__atk1": [-22.5, -92.1], "u_h_germans__atk2": [-8.2, 1.4], "u_h_english__atk2": [-1.1, 42.0], "u_h_malians__atk1": [-60.4, -47.6], "u_h_ottomans__atk1": [0.2, -39.5], "u_h_ottomans__atk2": [0.6, 9.7], "u_h_persians__atk1": [0.3, -46.8], "u_h_malians__atk2": [-11.5, 21.7], "u_h_persians__atk2": [0.7, -22.6], "u_h_poles__atk1": [-5.9, -94.5], "u_h_poles__atk2": [3.1, -6.6], "u_h_rus__atk1": [2.4, -54.7], "u_h_rus__atk2": [-0.5, -5.8], "u_h_saracens__atk1": [0.7, -44.7], "u_h_saracens__atk2": [-17.4, -14.3], "u_hussar__atk1": [-25.1, -9.7], "u_hussar__atk2": [0.5, 2.6], "u_knight_africa__atk2": [-26.5, 15.4], "u_knight_east__atk1": [-25.3, -45.7], "u_knight_africa__atk1": [-13.3, -27.2], "u_knight_east__atk2": [17.9, 2.3], "u_knight_mid__atk1": [14.1, -15.7], "u_knight_mid__atk2": [-14.3, 31.6], "u_knight_norse__atk1": [-25.1, -47.3], "u_knight_norse__atk2": [5.3, 26.4], "u_knight_steppe__atk1": [-28.2, -19.5], "u_knight_steppe__atk2": [9.8, 27.0], "u_knight_west__atk1": [-5.7, -30.3], "u_knight_west__atk2": [-0.5, 9.2], "u_lightcav_africa__atk1": [10.6, -57.1], "u_lightcav_africa__atk2": [-7.9, -12.4], "u_lightcav_east__atk1": [0.2, -27.7], "u_lightcav_east__atk2": [0.2, 0.3], "u_lightcav_mid__atk1": [0.1, -60.5], "u_lightcav_mid__atk2": [-0.8, -12.0], "u_lightcav_norse__atk1": [15.6, -48.1], "u_lightcav_norse__atk2": [7.6, 8.4], "u_lightcav_steppe__atk1": [25.5, -49.2], "u_lightcav_west__atk2": [7.5, -8.6], "u_lightcav_west__atk1": [-5.8, -86.5], "u_mameluke__atk1": [6.3, -38.7], "u_mameluke__atk2": [3.9, -23.0], "u_lightcav_steppe__atk2": [19.8, -0.7], "u_paladin_africa__atk1": [-40.6, -37.6], "u_paladin_africa__atk2": [0.1, 19.2], "u_paladin_east__atk1": [-3.0, -46.8], "u_paladin_mid__atk1": [-5.0, -75.3], "u_paladin_norse__atk1": [-10.1, -84.7], "u_paladin_east__atk2": [-21.6, 10.7], "u_paladin_mid__atk2": [30.0, 35.9], "u_paladin_norse__atk2": [-119.3, 42.1], "u_paladin_steppe__atk1": [-76.1, -69.5], "u_paladin_west__atk1": [-11.7, -31.4], "u_paladin_steppe__atk2": [0.4, 10.8], "u_paladin_west__atk2": [0.6, 9.8], "u_savaran__atk1": [-30.2, -42.9], "u_savaran__atk2": [-5.9, 17.9], "u_scout_africa__atk1": [3.1, -24.4], "u_scout_africa__atk2": [6.0, 1.7], "u_scout_east__atk1": [-10.2, -23.3], "u_scout_east__atk2": [7.4, -4.3], "u_scout_norse__atk1": [18.7, -50.6], "u_scout_mid__atk2": [-0.4, 11.6], "u_scout_norse__atk2": [-111.9, 11.2], "u_scout_mid__atk1": [-19.9, -84.3], "u_scout_steppe__atk1": [19.1, -59.9], "u_scout_west__atk2": [0.7, -7.4], "u_archer_africa__draw": [-8.2, -30.9], "u_scout_west__atk1": [0.7, -77.2], "u_archer_east__draw": [-0.2, -30.0], "u_archer_west__draw": [-12.4, -88.6], "u_archer_mid__draw": [-20.2, -30.3], "u_archer_norse__draw": [5.0, -69.1], "u_archer_steppe__draw": [-0.9, -46.6], "u_chukonu__draw": [2.9, 0.9], "u_elitearcher_norse__draw": [-7.8, -69.6], "u_elitearcher_east__draw": [-8.2, -22.9], "u_elitearcher_africa__draw": [-13.2, -48.5], "u_elitearcher_mid__draw": [1.2, -40.6], "u_elitearcher_steppe__draw": [-1.9, -34.7], "u_elitearcher_west__draw": [-8.5, -86.6], "u_h_mongols__draw": [9.9, -29.0], "u_hwarang__draw": [0.4, -14.3], "u_janissary__draw": [-5.9, 1.7], "u_jinete__draw": [-5.2, -58.9], "u_mangudai__draw": [0.8, -34.7], "u_longbow__draw": [-20.8, -45.6], "u_xbow_africa__draw": [-10.2, -6.3], "u_xbow_east__draw": [-2.4, -1.6], "u_xbow_mid__draw": [-7.7, 0.8], "u_xbow_norse__draw": [-1.0, -2.2], "u_monk_africa__heal1": [-31.8, -108.4], "u_xbow_west__draw": [0.4, -0.1], "u_monk_east__heal1": [-2.1, -123.6], "u_monk_mid__heal1": [-17.5, -110.6], "u_monk_norse__heal1": [-19.7, -109.0], "u_monk_steppe__heal1": [-34.9, -125.9], "u_monk_west__heal1": [-29.2, -81.2], "u_scout_steppe__atk2": [-109.2, 10.4], "u_arquebus__draw": [-17.3, 1.7], "u_musketeer__draw": [-20.5, 35.9], "u_rifleman__draw": [-2.1, -4.5], "u_villager_e2__chop2": [-6.5, 5.6], "u_villager_e3__chop1": [-28.2, -80.5], "u_villager_e3__chop2": [-19.2, 14.0], "u_villager_e1__chop2": [-18.1, 11.8], "u_villager_e2__chop1": [-10.8, -89.3], "u_villager_e1__chop1": [-16.7, -79.8], "u_villager_e1__mine1": [1.8, -107.9], "u_villager_e3__mine1": [-15.4, -116.1], "u_villager_e2__mine1": [-4.1, -120.2], "u_villager_e2__mine2": [-35.0, 21.3], "u_villager_e3__mine2": [-29.7, 28.2], "u_villager_e1__mine2": [-15.7, 36.5], "u_villager_e1__build1": [-26.2, -53.3], "u_villager_e1__build2": [0.9, 9.9], "u_villager_e2__build1": [-11.7, -76.5], "u_villager_e2__build2": [1.1, 0.4], "u_villager_e3__build1": [-16.4, -84.8], "u_villager_e3__build2": [-3.5, -0.2], "u_villager_e3__farm1": [-13.5, -113.7], "u_villager_e1__farm1": [-16.7, -80.8], "u_villager_e2__farm1": [-19.3, -99.3], "u_villager_e2__farm2": [0.2, 22.2], "u_villager_e1__farm2": [1.4, 18.9], "u_monk_e2__heal1": [-9.0, -18.5], "u_monk_e3__heal1": [-11.2, 1.7], "u_villager_e3__farm2": [-10.7, 18.7], "u_marine__draw": [-12.1, 1.7], "u_sniper__draw": [-1.9, -2.2], "u_infantry__draw": [-9.9, -3.4], "u_smg__draw": [-37.9, 3.3], "u_commando__draw": [-13.5, -6.6], "u_bazooka__draw": [0.8, 0.3]};
/* Battle of the Crowns v2: a medieval real-time strategy game for phones.
   All original code and art (drawn in code). Game systems inspired by the open-source game 0 A.D.:
   three phases, citizen soldiers, territory, capturing, fields, trade, heroes, ranks and navies. */
'use strict';
(function(){
let W=128,H=128,N=W*H;const DT=0.05;
const $=s=>document.querySelector(s);
const cv=$('#game'),ctx=cv.getContext('2d');
let DPR=1,VW=1,VH=1;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const R4=['food','wood','stone','gold'];
const PHASE=['Village','Town','City','Kingdom','Renaissance','Imperial','Industrial','Great War','World War','Modern'];const PHASE_UP=['town','city','kingdom','renaissance','imperial','industrial','greatwar','worldwar','modern'];
const PCOL=['#2f6fe0','#d6392b','#3a9a46','#d9a521'];
const PNAME=['You','Red','Green','Gold'];
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rnd=Math.random;
const ri=n=>Math.floor(rnd()*n);
const DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1];

/* ---------- civilizations ---------- */
// mods: applied to a player's modifier set at game start. uu = unique unit (trained at the castle), hero = trained at the castle in the City phase.
const CIVS={
 english:{n:'English',style:'west',bonus:'Archers +1 range. Longbowmen outrange everyone.',mods:m=>{m.arcRng+=1},uu:'longbow',hero:'h_english'},
 french:{n:'French',style:'west',bonus:'Cavalry +20% health. Gendarmes crush lines.',mods:m=>{m.hp.cav+=.2},uu:'gendarme',hero:'h_french'},
 germans:{n:'Holy Roman Empire',style:'west',bonus:'Buildings +15% health, towers fire +1 arrow.',mods:m=>{m.bhp+=.15;m.towerArr+=1},uu:'landsknecht',hero:'h_germans'},
 castilians:{n:'Castilians',style:'west',bonus:'Builders work 25% faster.',mods:m=>{m.build+=.25},uu:'jinete',hero:'h_castilians'},
 byzantines:{n:'Byzantines',style:'mid',bonus:'Spearmen and archers cost 20% less.',mods:m=>{m.cost.spear=.8;m.cost.archer=.8},uu:'cataphract',hero:'h_byzantines'},
 saracens:{n:'Saracens',style:'mid',bonus:'Trade carts earn 30% more; better barter prices.',mods:m=>{m.trade+=.3;m.barter=.5},uu:'mameluke',hero:'h_saracens'},
 vikings:{n:'Vikings',style:'norse',bonus:'Soldiers gather 25% faster; ships cost 20% less.',mods:m=>{m.citGather+=.25;m.shipCost=.8},uu:'berserker',hero:'h_vikings'},
 celts:{n:'Celts',style:'norse',bonus:'Woodcutting +15%, infantry move 10% faster.',mods:m=>{m.rate.wood+=.15;m.spd.inf+=.1},uu:'woad',hero:'h_celts'},
 japanese:{n:'Japanese',style:'east',bonus:'Infantry attack 20% faster; fishing +25%.',mods:m=>{m.infRate=.8;m.rate.fish+=.25},uu:'samurai',hero:'h_japanese'},
 chinese:{n:'Chinese',style:'east',bonus:'Start with 3 more villagers; upgrades cost 15% less.',mods:m=>{m.techCost=.85;m.extraVil=3},uu:'chukonu',hero:'h_chinese'},
 mongols:{n:'Mongols',style:'east',bonus:'Cavalry 15% faster; hunting +40%.',mods:m=>{m.spd.cav+=.15;m.rate.hunt+=.4},uu:'mangudai',hero:'h_mongols'},
 scots:{n:'Scots',style:'norse',bonus:'Infantry +15% health; builders work 15% faster.',mods:m=>{m.hp.inf=(m.hp.inf||0)+.15;m.build+=.15},uu:'highlander',hero:'h_scots'},
 poles:{n:'Poles',style:'west',bonus:'Knights cost 15% less; gold mining +15%.',mods:m=>{m.cost.knight=.85;m.rate.gold+=.15},uu:'hussar',hero:'h_poles'},
 rus:{n:'Rus',style:'norse',bonus:'Hunting +30%; woodcutting +10%; buildings +10% health.',mods:m=>{m.rate.hunt+=.3;m.rate.wood+=.1;m.bhp+=.1},uu:'druzhina',hero:'h_rus'},
 ottomans:{n:'Ottomans',style:'mid',bonus:'Siege +25% health; units train 10% faster.',mods:m=>{m.hp.sie=(m.hp.sie||0)+.25;m.train+=.1},uu:'janissary',hero:'h_ottomans'},
 persians:{n:'Persians',style:'mid',bonus:'Fields +15%; cavalry +10% health.',mods:m=>{m.rate.farm+=.15;m.hp.cav+=.1},uu:'savaran',hero:'h_persians'},
 koreans:{n:'Koreans',style:'east',bonus:'Towers reach 2 tiles farther; stone mining +20%.',mods:m=>{m.towerRng=(m.towerRng||0)+2;m.rate.stone+=.2},uu:'hwarang',hero:'h_koreans'},
 malians:{n:'Malians',style:'mid',bonus:'Gold mining +25%; trade carts earn 15% more.',mods:m=>{m.rate.gold+=.25;m.trade+=.15},uu:'gbeto',hero:'h_malians'},
 ethiopians:{n:'Ethiopians',style:'mid',bonus:'Ranged units +1 attack; fields +10%.',mods:m=>{m.atk.p+=1;m.rate.farm+=.1},uu:'shotel',hero:'h_ethiopians'}
};
const CKEYS=Object.keys(CIVS);

/* ---------- units ---------- */
// tag: vil villager, inf infantry, arc ranged foot, cav cavalry, sie siege, shp ship, mon monk, trd trader, her hero
// cit: citizen soldier (can gather and build), look: drawing template
const U={
 villager:{n:'Villager',hp:30,atk:3,at:'m',rng:0,arm:[0,0],spd:1.35,los:5,cost:{food:50},tm:12,ph:0,tag:'vil',rate:1.6,look:'villager',d:'Gathers, builds and repairs.'},
 spear:{n:'Spearman',hp:50,atk:4,at:'m',rng:0,arm:[1,1],spd:1.3,los:5,cost:{food:50,wood:40},tm:12,ph:0,tag:'inf',rate:1.8,bon:{cav:12},cit:1,look:'spear',d:'Citizen soldier. Strong against cavalry. Can gather and build.'},
 archer:{n:'Archer',hp:35,atk:4,at:'p',rng:5,arm:[0,0],spd:1.3,los:7,cost:{food:50,wood:50},tm:12,ph:0,tag:'arc',rate:1.8,bon:{inf:2},cit:1,look:'archer',d:'Citizen soldier. Good against infantry. Can gather and build.'},
 scout:{n:'Scout Rider',hp:70,atk:4,at:'m',rng:0,arm:[1,2],spd:2.2,los:9,cost:{food:100},tm:14,ph:0,tag:'cav',rate:1.6,bon:{arc:4,sie:6},hunter:1,look:'scout',d:'Fast rider. Good against archers and siege. Hunts quickly.'},
 militia:{n:'Swordsman',hp:65,atk:7,at:'m',rng:0,arm:[2,1],spd:1.3,los:5,cost:{food:60,gold:30},tm:14,ph:1,tag:'inf',rate:1.6,bon:{inf:2},cit:1,look:'militia',d:'Citizen soldier. Good against infantry and buildings.'},
 xbow:{n:'Crossbowman',hp:40,atk:6,at:'p',rng:6,arm:[1,1],spd:1.25,los:8,cost:{wood:50,gold:40},tm:14,ph:1,tag:'arc',rate:2.2,bon:{cav:2,inf:2},cit:1,look:'xbow',d:'Citizen soldier. Hits hard, pierces armor.'},
 knight:{n:'Knight',hp:130,atk:11,at:'m',rng:0,arm:[3,3],spd:1.9,los:6,cost:{food:100,gold:80},tm:20,ph:2,tag:'cav',rate:1.8,look:'knight',d:'Heavy cavalry. Strong against archers and infantry.'},
 pikeman:{n:'Pikeman',hp:65,atk:5,at:'m',rng:0,arm:[1,2],spd:1.3,los:5,cost:{food:50,wood:40},tm:12,ph:1,tag:'inf',rate:1.8,bon:{cav:15},cit:1,look:'pikeman',d:'Upgraded spearman. Stops cavalry cold.'},
 halberd:{n:'Halberdier',hp:80,atk:6,at:'m',rng:0,arm:[1,3],spd:1.3,los:5,cost:{food:50,wood:40},tm:12,ph:3,tag:'inf',rate:1.8,bon:{cav:20},cit:1,look:'halberd',d:'Best spearman.'},
 manatarms:{n:'Man-at-Arms',hp:80,atk:9,at:'m',rng:0,arm:[2,2],spd:1.3,los:5,cost:{food:60,gold:30},tm:14,ph:1,tag:'inf',rate:1.6,bon:{inf:3},cit:1,look:'manatarms',d:'Upgraded swordsman.'},
 longsword:{n:'Long Swordsman',hp:100,atk:11,at:'m',rng:0,arm:[3,2],spd:1.3,los:5,cost:{food:60,gold:30},tm:14,ph:2,tag:'inf',rate:1.6,bon:{inf:4},cit:1,look:'longsword',d:'Veteran swordsman.'},
 elitearcher:{n:'Elite Archer',hp:45,atk:5,at:'p',rng:6,arm:[0,1],spd:1.3,los:8,cost:{food:50,wood:50},tm:12,ph:2,tag:'arc',rate:1.7,bon:{inf:3},cit:1,look:'elitearcher',d:'Upgraded archer with more range.'},
 lightcav:{n:'Light Cavalry',hp:95,atk:7,at:'m',rng:0,arm:[1,3],spd:2.3,los:10,cost:{food:100},tm:14,ph:1,tag:'cav',rate:1.5,bon:{arc:5,sie:8},hunter:1,look:'lightcav',d:'Upgraded scout rider.'},
 cavalier:{n:'Cavalier',hp:155,atk:13,at:'m',rng:0,arm:[3,4],spd:1.95,los:6,cost:{food:100,gold:80},tm:20,ph:2,tag:'cav',rate:1.8,look:'cavalier',d:'Upgraded knight.'},
 paladin:{n:'Paladin',hp:185,atk:15,at:'m',rng:0,arm:[4,5],spd:2,los:7,cost:{food:100,gold:80},tm:20,ph:3,tag:'cav',rate:1.8,look:'paladin',d:'The finest knight.'},
 champ:{n:'Champion',hp:100,atk:13,at:'m',rng:0,arm:[3,2],spd:1.3,los:6,cost:{food:80,gold:60},tm:18,ph:2,tag:'inf',rate:1.7,bon:{inf:3},look:'champ',d:'Elite infantry. Cannot gather.'},
 king:{n:'King',hp:300,atk:7,at:'m',rng:0,arm:[3,3],spd:1.15,los:8,cost:{food:1},tm:1,ph:9,tag:'kng',rate:1.5,look:'king',d:'Your King. If he dies, you lose (Regicide).'},
 monk:{n:'Monk',hp:40,atk:0,at:'m',rng:0,arm:[0,0],spd:1.2,los:8,cost:{gold:100},tm:16,ph:1,tag:'mon',rate:1,heal:3,look:'monk',d:'Heals nearby wounded units. Tap a relic to carry it to a monastery for steady gold.'},
 spy:{n:'Spy',hp:45,atk:3,at:'m',rng:0,arm:[0,1],spd:1.5,los:11,cost:{gold:120,food:30},tm:22,ph:1,tag:'spy',rate:1,look:'spy',d:'Hidden from enemy soldiers unless they get very close. Tap an enemy town center, market or castle to steal gold, or any other building to set it on fire (once a minute; the spy is exposed for a while afterwards).'},
 wagon:{n:'Supply Wagon',hp:140,atk:0,at:'m',rng:0,arm:[0,4],spd:1.1,los:6,cost:{food:120,wood:80},tm:20,ph:1,tag:'trd',rate:1,d:'Keeps soldiers within 12 tiles supplied far from home.'},
 train:{n:'Goods Train',hp:750,atk:0,at:'m',rng:0,arm:[5,9],spd:4,los:7,cost:{wood:160,gold:160},tm:26,ph:6,tag:'trd',rate:1,look:'trader',rail:1,d:'Runs by itself between your two farthest stations on a line and earns gold on every run: the longer the line, the more it pays. It cannot leave the track.'},
 trader:{n:'Trade Cart',hp:80,atk:0,at:'m',rng:0,arm:[0,2],spd:1.4,los:6,cost:{food:100,gold:80},tm:16,ph:1,tag:'trd',rate:1,look:'trader',d:'Carries goods between two of your markets for gold.'},
 ram:{n:'Battering Ram',hp:260,atk:2,at:'m',rng:0,arm:[-3,150],spd:.8,los:4,cost:{wood:250,gold:100},tm:26,ph:1,tag:'sie',rate:3,bon:{bld:130},look:'ram',d:'Smashes buildings. Weak to melee.'},
 mangonel:{n:'Mangonel',hp:120,atk:14,at:'p',rng:8,arm:[0,10],spd:.75,los:9,cost:{wood:250,gold:150},tm:28,ph:2,tag:'sie',rate:5,bon:{bld:30},splash:1.2,look:'mangonel',d:'Hurls stones that hit groups of units.'},
 stower:{n:'Siege Tower',hp:320,atk:0,at:'m',rng:0,arm:[1,10],spd:.7,los:6,cost:{wood:260,gold:60},tm:32,ph:2,tag:'sie',rate:1,d:'Tap an enemy wall: the tower rolls up and docks, and your soldiers can climb over that stretch of wall.'},
 treb:{n:'Trebuchet',hp:180,atk:2,at:'p',rng:12,arm:[1,150],spd:.65,los:12,cost:{wood:300,gold:250},tm:34,ph:2,tag:'sie',rate:8,bon:{bld:260},look:'treb',d:'Huge range. Destroys walls and castles.'},
 sheep:{n:'Sheep',hp:10,atk:0,at:'m',rng:0,arm:[0,0],spd:.8,los:3,cost:{food:50},tm:8,ph:0,tag:'ani',rate:1,look:'sheep',d:'Fattened at the corral. Hunt it for 100 food.'},
 fishboat:{n:'Fishing Boat',hp:80,atk:0,at:'m',rng:0,arm:[0,2],spd:1.6,los:7,cost:{wood:80},tm:14,ph:0,tag:'shp',rate:1,nav:1,look:'fishboat',d:'Catches fish and brings it to the dock.'},
 merchant:{n:'Merchant Ship',hp:180,atk:0,at:'m',rng:0,arm:[1,3],spd:1.7,los:6,cost:{wood:110,gold:60},tm:20,ph:1,tag:'shp',rate:1,nav:1,look:'cog',d:'Sails on its own between your dock and the farthest other dock, yours or an ally’s, for gold. Allied docks pay 40% more.'},
 cog:{n:'Transport Cog',hp:220,atk:0,at:'m',rng:0,arm:[1,4],spd:1.6,los:7,cost:{wood:125},tm:18,ph:0,tag:'shp',rate:1,nav:1,cap:10,look:'cog',d:'Carries up to 10 land units. Select land units and tap the cog to board; select the cog and tap the shore to land them.'},
 fireship:{n:'Fire Ship',hp:170,atk:3,at:'p',rng:2.5,arm:[0,3],spd:1.8,los:7,cost:{wood:90,gold:40},tm:18,ph:1,tag:'shp',rate:.45,bon:{shp:7},nav:1,look:'fireship',d:'Sprays fire at close range. Burns other ships fast.'},
 demoship:{n:'Demolition Ship',hp:70,atk:140,at:'m',rng:0,arm:[0,2],spd:2,los:6,cost:{wood:70,gold:50},tm:14,ph:1,tag:'shp',rate:1,demo:1,nav:1,look:'demoship',d:'Rams a ship or shore building and blows up, hurting everything close by.'},
 galley:{n:'War Galley',hp:220,atk:7,at:'p',rng:7,arm:[1,3],spd:1.7,los:9,cost:{wood:160,gold:60},tm:20,ph:1,tag:'shp',rate:2,bon:{shp:4,bld:6},nav:1,look:'galley',d:'Warship with archers. Rules the water.'},
 // Renaissance (about 1450-1600): the first guns, beside pikes and plate
 arquebus:{n:'Arquebusier',hp:55,atk:17,at:'p',rng:6,arm:[1,2],spd:1.2,los:8,cost:{food:60,gold:55},tm:18,ph:4,tag:'arc',rate:3.6,bon:{inf:3,cav:3},gun:1,look:'arquebus',d:'Fires a matchlock gun. Slow to reload, but each shot hits far harder than an arrow.'},
 bombard:{n:'Bombard',hp:160,atk:30,at:'p',rng:11,arm:[1,150],spd:.6,los:12,cost:{wood:250,gold:300},tm:38,ph:4,tag:'sie',rate:7,bon:{bld:230},splash:.9,gun:2,look:'bombard',d:'An early cannon. Batters walls and buildings from far away. Helpless up close.'},
 carrack:{n:'Carrack',hp:380,atk:14,at:'p',rng:8,arm:[2,5],spd:1.6,los:10,cost:{wood:260,gold:140},tm:30,ph:4,tag:'shp',rate:3,bon:{shp:10,bld:20},nav:1,gun:2,look:'carrack',d:'A tall sailing warship with guns on deck. Outfights galleys.'},
 // Imperial (about 1600-1780): flintlock muskets with bayonets replace the pike; field guns, dragoons, ships of the line
 musketeer:{n:'Musketeer',hp:70,atk:20,at:'p',rng:7,arm:[2,2],spd:1.25,los:9,cost:{food:65,gold:60},tm:18,ph:5,tag:'arc',rate:2.8,bon:{inf:3,cav:9},gun:1,look:'musketeer',d:'Flintlock musket with a bayonet: shoots like a gunner and holds off cavalry like a pikeman.'},
 dragoon:{n:'Dragoon',hp:135,atk:15,at:'p',rng:4,arm:[2,3],spd:2,los:9,cost:{food:110,gold:90},tm:22,ph:5,tag:'cav',rate:2.6,bon:{arc:4,sie:8},gun:1,look:'dragoon',d:'Mounted soldier with a carbine. Rides fast, shoots from the saddle, hunts down gunners and cannon.'},
 fieldgun:{n:'Field Gun',hp:150,atk:38,at:'p',rng:10,arm:[1,120],spd:.85,los:11,cost:{wood:200,gold:260},tm:32,ph:5,tag:'sie',rate:5,bon:{bld:90,inf:8,arc:8},splash:1.2,gun:2,look:'bombard',d:'A light bronze cannon that keeps up with the army. Tears holes in massed soldiers.'},
 shipline:{n:'Ship of the Line',hp:620,atk:20,at:'p',rng:9,arm:[3,6],spd:1.5,los:11,cost:{wood:420,gold:260},tm:40,ph:5,tag:'shp',rate:3,multi:2,bon:{shp:12,bld:25},nav:1,gun:2,look:'carrack',d:'Two decks of guns firing broadsides. Rules the sea.'},
 // Industrial (about 1780-1900): rifles, steam and iron
 rifleman:{n:'Rifleman',hp:85,atk:26,at:'p',rng:9,arm:[2,3],spd:1.3,los:10,cost:{food:70,gold:65},tm:18,ph:6,tag:'arc',rate:2.2,bon:{inf:3,cav:9},gun:1,look:'musketeer',d:'A rifled barrel shoots farther and straighter than any musket, and reloads faster.'},
 cuirassier:{n:'Cuirassier',hp:230,atk:19,at:'m',rng:0,arm:[5,6],spd:2,los:7,cost:{food:120,gold:110},tm:22,ph:6,tag:'cav',rate:1.7,look:'paladin',d:'Heavy cavalry in a steel breastplate. The last great horsemen: they ride down guns and gunners.'},
 artillery:{n:'Rifled Artillery',hp:170,atk:55,at:'p',rng:13,arm:[1,120],spd:.8,los:13,cost:{wood:220,gold:320},tm:36,ph:6,tag:'sie',rate:5.5,bon:{bld:200,inf:8,arc:8},splash:1.4,gun:2,look:'bombard',d:'Breech-loading steel guns that outrange everything and flatten walls and soldiers alike.'},
 gatling:{n:'Gatling Gun',hp:140,atk:8,at:'p',rng:7,arm:[1,20],spd:.85,los:9,cost:{wood:150,gold:280},tm:30,ph:6,tag:'sie',rate:.45,bon:{inf:2,arc:2,cav:2},gun:1,look:'bombard',d:'A hand-cranked gun that pours out bullets. Mows down soldiers in the open; useless against walls.'},
 ironclad:{n:'Ironclad',hp:900,atk:32,at:'p',rng:10,arm:[6,12],spd:1.55,los:11,cost:{wood:300,gold:420},tm:44,ph:6,tag:'shp',rate:3.5,bon:{shp:18,bld:35},nav:1,gun:2,look:'carrack',d:'A steam warship plated in iron. Wooden ships can barely scratch it.'},
 // Great War (about 1900-1925): machine guns, tanks, aircraft and dreadnoughts
 infantry:{n:'Infantryman',hp:105,atk:32,at:'p',rng:10,arm:[2,4],spd:1.3,los:11,cost:{food:75,gold:70},tm:18,ph:7,tag:'arc',rate:1.9,bon:{inf:3,cav:10},gun:1,look:'musketeer',d:'A soldier with a bolt-action rifle and a steel helmet. Fast, accurate fire at long range.'},
 mgun:{n:'Machine Gun',hp:170,atk:10,at:'p',rng:8,arm:[2,25],spd:.85,los:10,cost:{wood:150,gold:320},tm:30,ph:7,tag:'sie',rate:.3,bon:{inf:3,arc:3,cav:3},gun:1,look:'bombard',d:'Pins down what it hits: enemies under fire move slowly.'},
 spg:{n:'Self-Propelled Gun',hp:420,atk:85,at:'p',rng:16,arm:[4,140],spd:1.25,los:16,cost:{wood:300,gold:440},tm:40,ph:8,tag:'sie',rate:6,bon:{bld:250,inf:11,arc:11},gun:2,d:'Artillery on tracks: keeps up with the tanks.'},
 howitzer:{n:'Howitzer',hp:200,atk:75,at:'p',rng:15,arm:[1,120],spd:.75,los:15,cost:{wood:260,gold:380},tm:38,ph:7,tag:'sie',rate:6,bon:{bld:240,inf:10,arc:10},splash:1.8,gun:2,look:'bombard',d:'A heavy gun that lobs huge shells over a great distance. Flattens buildings and anything standing close together.'},
 tank:{n:'Tank',hp:520,atk:30,at:'p',rng:5,arm:[9,30],spd:1.25,los:8,cost:{wood:200,gold:450},tm:40,ph:7,tag:'sie',rate:2.4,bon:{bld:40,inf:4,arc:4},splash:.6,gun:2,look:'bombard',d:'An armoured machine on tracks. Bullets and arrows bounce off it; it rolls up to walls and guns and smashes them. Built at the Factory.'},
 biplane:{n:'Biplane',hp:130,atk:14,at:'p',rng:3,arm:[0,4],spd:3.2,los:13,cost:{wood:150,gold:300},tm:30,ph:7,tag:'shp',rate:1,bon:{inf:3,arc:3,sie:8,shp:8},nav:1,air:1,gun:1,look:'galley',d:'Flies over land, sea, walls and forest. Scouts far and strafes soldiers, guns and ships. Only guns, archers, towers and other aircraft can hit it; cannons and swords cannot.'},
 dreadnought:{n:'Dreadnought',hp:1500,atk:48,at:'p',rng:12,arm:[9,16],spd:1.5,los:13,cost:{wood:400,gold:650},tm:55,ph:7,tag:'shp',rate:3.5,multi:2,bon:{shp:22,bld:45},nav:1,gun:2,look:'carrack',d:'An all-big-gun steel battleship. Rules the sea and shells the shore from far away, but it cannot hit aircraft.'},
 // World War (about 1935-1950): fast tanks, fighters, bombers, submarines and radar
 smg:{n:'Assault Trooper',hp:130,atk:17,at:'p',rng:8,arm:[3,5],spd:1.4,los:11,cost:{food:80,gold:75},tm:18,ph:8,tag:'arc',rate:.8,bon:{inf:3,cav:8},gun:1,look:'musketeer',d:'A soldier with a submachine gun: a storm of bullets at medium range.'},
 mtank:{n:'Medium Tank',hp:820,atk:52,at:'p',rng:7,arm:[13,40],spd:1.75,los:9,cost:{wood:220,gold:520},tm:42,ph:8,tag:'sie',rate:2.2,bon:{bld:60,sie:25,inf:4,arc:4},splash:.7,gun:2,look:'bombard',d:'Fast, well armoured and armed with a long gun in a turning turret. The backbone of a modern army.'},
 aagun:{n:'Anti-Aircraft Gun',hp:190,atk:6,at:'p',rng:11,arm:[2,25],spd:.8,los:13,cost:{wood:160,gold:260},tm:28,ph:8,tag:'sie',rate:.7,bon:{shp:30},gun:1,look:'bombard',d:'Fills the sky with shells. Deadly to aircraft (and to ships that come too close); weak against everything else.'},
 fighter:{n:'Fighter',hp:230,atk:22,at:'p',rng:3.5,arm:[1,6],spd:4.2,los:14,cost:{wood:160,gold:360},tm:30,ph:8,tag:'shp',rate:.8,bon:{inf:3,arc:3,sie:8,shp:12},nav:1,air:1,gun:1,look:'galley',d:'A fast monoplane. Sweeps enemy aircraft from the sky and strafes soldiers and guns.'},
 transport:{n:'Transport Plane',hp:440,atk:6,at:'p',rng:3,arm:[1,8],spd:2.9,los:12,cost:{wood:220,gold:380},tm:36,ph:8,tag:'shp',rate:1.2,nav:1,air:1,gun:1,look:'galley',d:'Carries paratroopers. Fly it over the enemy and use Paradrop to land five soldiers behind their lines.'},
 bomber:{n:'Bomber',hp:380,atk:85,at:'p',rng:1.5,arm:[1,8],spd:2.7,los:12,cost:{wood:250,gold:520},tm:44,ph:8,tag:'shp',rate:5,bon:{bld:260,sie:30},splash:1.6,nav:1,air:1,gun:2,look:'galley',d:'Flies over the walls and drops heavy bombs on buildings and armies. It cannot fight other aircraft: escort it with fighters.'},
 torpboat:{n:'Torpedo Boat',hp:300,atk:26,at:'p',rng:5,arm:[2,8],spd:2.7,los:9,cost:{wood:150,gold:130},tm:22,ph:7,tag:'shp',rate:2.6,bon:{shp:95},nav:1,gun:2,look:'galley',d:'Small, cheap and very fast. Its torpedoes tear open battleships and carriers many times its size, but it is thin-skinned and nearly useless against the shore.'},
 submarine:{n:'Submarine',hp:420,atk:55,at:'p',rng:6,arm:[3,12],spd:1.7,los:9,cost:{wood:260,gold:380},tm:36,ph:8,tag:'shp',rate:4,bon:{shp:150},nav:1,gun:2,look:'galley',sonar:1,d:'Runs submerged: the enemy cannot see it until a destroyer, another submarine, an aircraft or a shore tower is close, or it fires. Its torpedoes sink even a dreadnought; almost harmless against the shore.'},
 // Modern (about 1950 to today): jets, helicopters, missiles and main battle tanks
 marine:{n:'Modern Infantry',hp:165,atk:22,at:'p',rng:9,arm:[4,8],spd:1.45,los:12,cost:{food:90,gold:85},tm:18,ph:9,tag:'arc',rate:.7,bon:{inf:3,cav:8},gun:1,look:'musketeer',d:'A professional soldier with an assault rifle and body armour.'},
 mbt:{n:'Main Battle Tank',hp:1250,atk:82,at:'p',rng:8,arm:[17,55],spd:1.95,los:10,cost:{wood:250,gold:650},tm:44,ph:9,tag:'sie',rate:2.1,bon:{bld:80,sie:40,inf:4,arc:4},splash:.8,gun:2,look:'bombard',d:'Composite armour, a huge gun and a powerful engine: the master of the modern battlefield.'},
 rocket:{n:'Rocket Artillery',hp:240,atk:95,at:'p',rng:18,arm:[2,90],spd:1.3,los:18,cost:{wood:300,gold:480},tm:40,ph:9,tag:'sie',rate:6.5,bon:{bld:260,inf:12,arc:12},splash:2.2,gun:2,look:'bombard',d:'A truck that fires a salvo of rockets across the map. Devastating to buildings and massed troops; helpless up close.'},
 jet:{n:'Jet Fighter',hp:330,atk:40,at:'p',rng:5,arm:[2,8],spd:5.6,los:16,cost:{wood:180,gold:480},tm:32,ph:9,tag:'shp',rate:.9,bon:{inf:3,arc:3,sie:10,shp:18},nav:1,air:1,gun:1,look:'galley',d:'Faster than anything else in the game. Rules the sky and strikes targets on the ground.'},
 heli:{n:'Attack Helicopter',hp:430,atk:15,at:'p',rng:5,arm:[2,10],spd:3,los:13,cost:{wood:200,gold:460},tm:36,ph:9,tag:'shp',rate:.45,bon:{sie:16,inf:3,arc:3},nav:1,air:1,gun:1,look:'galley',d:'Hovers over the battlefield hunting tanks and guns with rockets and a chin cannon.'},
 carrier:{n:'Aircraft Carrier',hp:1700,atk:9,at:'p',rng:7,arm:[6,12],spd:1.5,los:16,cost:{wood:500,gold:800},tm:70,ph:8,tag:'shp',rate:1.2,bon:{shp:4},nav:1,gun:1,d:'A floating airfield. Launches its own fighters and bombers at sea (buttons on the ship); weak in a gun fight, so escort it.'},
 destroyer:{n:'Missile Destroyer',hp:1300,atk:44,at:'p',rng:13,arm:[7,14],spd:1.9,los:15,cost:{wood:380,gold:620},tm:48,ph:9,tag:'shp',rate:2.2,bon:{shp:30,bld:30},nav:1,gun:1,look:'carrack',sonar:1,d:'A fast warship armed with guided missiles: it sinks ships, shells the shore and shoots down aircraft. Its sonar finds submarines 7 tiles away.'},
 // units that only exist because the world moved on (see ERA_* below)
 armcar:{n:'Armoured Car',hp:270,atk:9,at:'p',rng:6,arm:[5,18],spd:2.8,los:11,cost:{wood:120,gold:220},tm:26,ph:7,tag:'sie',rate:.4,bon:{inf:2,arc:2},gun:1,look:'bombard',d:'A fast armoured car with a machine gun. It took over from the cavalry: scouting, raiding and running down infantry.'},
 ifv:{n:'Infantry Fighting Vehicle',hp:540,atk:17,at:'p',rng:7,arm:[9,30],spd:2.6,los:12,cost:{wood:160,gold:340},tm:30,ph:9,tag:'sie',rate:.35,bon:{inf:3,arc:3,sie:4},gun:1,look:'bombard',d:'A tracked armoured vehicle with an autocannon: fast, tough, and it can shoot at aircraft.'},
 sniper:{n:'Sniper',hp:70,atk:60,at:'p',rng:13,arm:[0,2],spd:1.2,los:15,cost:{food:90,gold:110},tm:24,ph:7,tag:'arc',rate:4.5,bon:{inf:25,arc:25},gun:1,look:'musketeer',d:'Camouflaged: enemies cannot see a sniper that stands still unless they come within 3 tiles. Firing gives the position away for a moment.'},
 bazooka:{n:'Anti-Tank Team',hp:115,atk:36,at:'p',rng:7,arm:[2,4],spd:1.25,los:10,cost:{food:80,gold:120},tm:22,ph:8,tag:'arc',rate:3.2,bon:{sie:95,bld:30},gun:2,look:'musketeer',d:'Tank hunters. Dig in to hold a spot: tougher and deadlier, but cannot move.'},
 atrain:{n:'Armoured Train',hp:1100,atk:34,at:'p',rng:8,arm:[9,16],spd:2.6,los:11,cost:{wood:320,gold:380},tm:46,ph:7,tag:'sie',rate:1.5,bon:{bld:20,sie:15},splash:.8,gun:2,look:'bombard',rail:1,rfree:1,d:'A steel-plated engine with gun wagons. Tap anywhere and it steams to the nearest point on your track, shelling every enemy within reach on the way. It cannot leave the rails.'},
 railgun:{n:'Railway Gun',hp:600,atk:150,at:'p',rng:22,arm:[3,60],spd:1.7,los:12,cost:{wood:450,gold:650},tm:70,ph:7,tag:'sie',rate:9,bon:{bld:420},splash:2.2,gun:2,look:'bombard',rail:1,rfree:1,minR:6,still:1,d:'The biggest gun of all, so heavy it only moves on rails. It must stand still to fire, cannot hit anything closer than 6 tiles, and flattens buildings from 22 tiles away.'},
 engineer:{n:'Combat Engineer',hp:95,atk:15,at:'p',rng:6,arm:[2,3],spd:1.3,los:10,cost:{food:70,gold:75},tm:20,ph:7,tag:'arc',rate:2.6,bon:{inf:2},gun:1,look:'musketeer',eng:1,d:'Finds buried mines within 5 tiles and digs them up: mines never go off under an engineer. Cuts barbed wire in moments. Send him ahead of the troops.'},
 commando:{n:'Commando',hp:230,atk:20,at:'p',rng:9,arm:[4,8],spd:1.7,los:13,cost:{food:150,gold:200},tm:30,ph:8,tag:'arc',rate:.55,bon:{inf:4,arc:4,bld:15},gun:1,look:'musketeer',d:'Elite raider. Demolition charge blows a hole in a building next to him.'},
 // unique units
 longbow:{n:'Longbowman',hp:40,atk:6,at:'p',rng:7,arm:[0,1],spd:1.3,los:9,cost:{wood:60,gold:40},tm:14,ph:1,tag:'arc',rate:2,bon:{inf:3},look:'longbow',uu:1,d:'English unique archer with great range.'},
 gendarme:{n:'Gendarme',hp:150,atk:13,at:'m',rng:0,arm:[4,4],spd:1.8,los:6,cost:{food:110,gold:90},tm:20,ph:1,tag:'cav',rate:1.9,look:'gendarme',uu:1,d:'French unique armored cavalry.'},
 landsknecht:{n:'Landsknecht',hp:95,atk:14,at:'m',rng:0,arm:[1,1],spd:1.35,los:6,cost:{food:80,gold:50},tm:16,ph:1,tag:'inf',rate:2,bon:{inf:4,cav:4},look:'landsknecht',uu:1,d:'Two-handed sword mercenary.'},
 jinete:{n:'Jinete',hp:80,atk:5,at:'p',rng:4,arm:[1,2],spd:2.2,los:8,cost:{food:90,wood:40},tm:16,ph:1,tag:'cav',rate:1.8,bon:{cav:3},look:'jinete',uu:1,d:'Castilian javelin rider.'},
 cataphract:{n:'Cataphract',hp:140,atk:11,at:'m',rng:0,arm:[4,3],spd:1.7,los:6,cost:{food:110,gold:90},tm:20,ph:1,tag:'cav',rate:1.8,bon:{inf:5},look:'cataphract',uu:1,d:'Byzantine armored cavalry that tramples infantry.'},
 mameluke:{n:'Camel Rider',hp:110,atk:9,at:'m',rng:0,arm:[1,2],spd:2,los:6,cost:{food:90,gold:60},tm:18,ph:1,tag:'cav',rate:1.8,bon:{cav:9},look:'mameluke',uu:1,d:'Saracen camel rider. Horses fear it.'},
 berserker:{n:'Berserker',hp:85,atk:11,at:'m',rng:0,arm:[1,1],spd:1.45,los:6,cost:{food:70,gold:40},tm:15,ph:1,tag:'inf',rate:1.6,regen:1,look:'berserker',uu:1,d:'Viking warrior that heals over time.'},
 woad:{n:'Woad Raider',hp:80,atk:10,at:'m',rng:0,arm:[0,1],spd:1.75,los:6,cost:{food:65,gold:35},tm:14,ph:1,tag:'inf',rate:1.5,look:'woad',uu:1,d:'Fast Celtic raider.'},
 samurai:{n:'Samurai',hp:90,atk:12,at:'m',rng:0,arm:[2,1],spd:1.4,los:6,cost:{food:70,gold:50},tm:15,ph:1,tag:'inf',rate:1.4,bon:{inf:4},look:'samurai',uu:1,d:'Japanese swordsman with lightning strikes.'},
 chukonu:{n:'Chu Ko Nu',hp:45,atk:4,at:'p',rng:5,arm:[0,1],spd:1.3,los:7,cost:{wood:50,gold:40},tm:14,ph:1,tag:'arc',rate:2,multi:3,look:'chukonu',uu:1,d:'Chinese repeating crossbow, fires three bolts.'},
 mangudai:{n:'Horse Archer',hp:75,atk:5,at:'p',rng:5,arm:[0,1],spd:2.2,los:8,cost:{food:80,wood:50},tm:16,ph:1,tag:'cav',rate:1.9,bon:{sie:4},look:'mangudai',uu:1,d:'Mongol mounted archer.'},
 // heroes
 highlander:{n:'Highlander',hp:90,atk:13,at:'m',rng:0,arm:[1,1],spd:1.45,los:6,cost:{food:70,gold:40},tm:15,ph:1,tag:'inf',rate:1.8,bon:{inf:2},look:'highlander',uu:1,d:'Scottish claymore warrior.'},
 hussar:{n:'Winged Hussar',hp:120,atk:11,at:'m',rng:0,arm:[2,2],spd:2.1,los:7,cost:{food:90,gold:60},tm:18,ph:1,tag:'cav',rate:1.7,bon:{arc:4,sie:4},look:'hussar',uu:1,d:'Polish lancer with feathered wings.'},
 druzhina:{n:'Druzhina',hp:100,atk:12,at:'m',rng:0,arm:[2,2],spd:1.3,los:6,cost:{food:70,gold:45},tm:15,ph:1,tag:'inf',rate:1.6,bon:{cav:3},look:'druzhina',uu:1,d:'Rus axe-and-shield retainer.'},
 janissary:{n:'Janissary',hp:50,atk:10,at:'p',rng:6,arm:[1,0],spd:1.25,los:8,cost:{food:50,gold:60},tm:16,ph:1,tag:'arc',rate:3,bon:{inf:3,cav:3},look:'janissary',uu:1,d:'Ottoman handgunner. Slow to reload, hits very hard.'},
 savaran:{n:'Savaran',hp:140,atk:12,at:'m',rng:0,arm:[3,2],spd:1.85,los:7,cost:{food:100,gold:70},tm:20,ph:1,tag:'cav',rate:1.8,look:'savaran',uu:1,d:'Persian armored cavalry.'},
 hwarang:{n:'Hwarang',hp:50,atk:6,at:'p',rng:7,arm:[1,1],spd:1.35,los:9,cost:{wood:50,gold:45},tm:14,ph:1,tag:'arc',rate:1.8,bon:{inf:2},look:'hwarang',uu:1,d:'Korean elite archer.'},
 gbeto:{n:'Gbeto',hp:55,atk:11,at:'m',rng:0,arm:[0,0],spd:1.7,los:6,cost:{food:50,gold:40},tm:12,ph:1,tag:'inf',rate:1.3,look:'gbeto',uu:1,d:'Fast West African warrior.'},
 shotel:{n:'Shotel Warrior',hp:70,atk:15,at:'m',rng:0,arm:[0,0],spd:1.6,los:6,cost:{food:50,gold:45},tm:10,ph:1,tag:'inf',rate:1.4,look:'shotel',uu:1,d:'Ethiopian swordsman with a curved blade. Trains fast.'},
 h_scots:{n:'Robert the Bruce',hp:400,atk:17,at:'m',rng:0,arm:[4,4],spd:1.5,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_poles:{n:'Jadwiga',hp:340,atk:12,at:'m',rng:0,arm:[5,5],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'heal',d:'Hero. Nearby soldiers slowly heal.'},
 h_rus:{n:'Alexander Nevsky',hp:400,atk:16,at:'m',rng:0,arm:[5,4],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_ottomans:{n:'Mehmed the Conqueror',hp:380,atk:15,at:'m',rng:0,arm:[5,4],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_persians:{n:'Shah Ismail',hp:360,atk:14,at:'m',rng:0,arm:[5,5],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_koreans:{n:'Yi Sun-sin',hp:380,atk:15,at:'m',rng:0,arm:[5,5],spd:1.45,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_malians:{n:'Sundiata Keita',hp:380,atk:15,at:'m',rng:0,arm:[4,4],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_ethiopians:{n:'Lalibela',hp:360,atk:14,at:'m',rng:0,arm:[4,4],spd:1.5,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'heal',d:'Hero. Nearby soldiers slowly heal.'},
 h_english:{n:'Richard the Lionheart',hp:400,atk:16,at:'m',rng:0,arm:[5,5],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_french:{n:'Joan of Arc',hp:350,atk:12,at:'m',rng:0,arm:[5,5],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_germans:{n:'Frederick Barbarossa',hp:380,atk:15,at:'m',rng:0,arm:[5,4],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_castilians:{n:'El Cid',hp:380,atk:15,at:'m',rng:0,arm:[5,4],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_byzantines:{n:'Belisarius',hp:360,atk:14,at:'m',rng:0,arm:[6,5],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_saracens:{n:'Saladin',hp:360,atk:14,at:'m',rng:0,arm:[5,5],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'heal',d:'Hero. Nearby soldiers slowly heal.'},
 h_vikings:{n:'Harald Hardrada',hp:420,atk:17,at:'m',rng:0,arm:[4,4],spd:1.4,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_celts:{n:'William Wallace',hp:400,atk:17,at:'m',rng:0,arm:[4,3],spd:1.45,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_japanese:{n:'Minamoto Yoshitsune',hp:380,atk:18,at:'m',rng:0,arm:[4,3],spd:1.5,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.3,look:'heroinf',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_chinese:{n:'Yue Fei',hp:400,atk:16,at:'m',rng:0,arm:[5,4],spd:1.45,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_mongols:{n:'Subutai',hp:360,atk:12,at:'p',rng:6,arm:[4,4],spd:2.2,los:9,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'heroarc',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'}
};
for(const k in U){const u=U[k];if(k.startsWith('h_'))u.tag2='her'}
const RAD={vil:.26,inf:.28,arc:.27,cav:.42,sie:.5,mon:.27,trd:.45,shp:.7,ani:.3};
const isHero=t=>t.startsWith('h_');

/* ---------- buildings ---------- */
// terr: territory radius when this building is a territory root. any: may be built outside your territory. gar: garrison slots.
const B={
 tc:{n:'Town Center',w:4,h:4,hp:3000,cost:{wood:300,stone:300,gold:200},tm:120,ph:1,pop:20,drop:['food','wood','stone','gold','iron','horse'],los:10,arr:{n:3,r:7,a:6},train:['villager','spear','archer','wagon'],tech:['loom','treadmill','wheel','masonry','conscript','architecture','town','city','kingdom','renaissance','imperial','industrial','greatwar','worldwar','modern','royal','drill','hoardings','spikes'],gar:20,terr:16,d:'Center of your town. Trains villagers. Claims territory.'},
 well:{n:'Well',w:1,h:1,hp:400,cost:{wood:30,stone:30},tm:10,ph:0,los:3,d:'Buildings within 7 tiles never catch fire, and fields nearby work 10% faster.'},
 house:{n:'House',w:2,h:2,hp:600,cost:{wood:60},tm:16,ph:0,pop:10,los:4,d:'+10 population.'},
 farmstead:{n:'Farmstead',w:2,h:2,hp:700,cost:{wood:100},tm:20,ph:0,drop:['food','horse'],los:6,tech:['gather','collar','plow','crop','enclosure','reaper','fertilizer','tractors','greenrev'],d:'Drop off food. Farming upgrades.'},
 storehouse:{n:'Storehouse',w:2,h:2,hp:700,cost:{wood:100},tm:20,ph:0,drop:['wood','stone','gold','iron'],los:6,tech:['axe','saw','stonem','goldm','goldm2','twoman','deepmine'],d:'Drop off wood, stone and gold. Gathering upgrades.'},
 field:{n:'Field',w:3,h:3,hp:300,cost:{wood:100},tm:14,ph:0,los:2,flat:1,slots:5,d:'Never runs out. Up to 5 farmers.'},
 corral:{n:'Corral',w:2,h:2,hp:500,cost:{wood:100},tm:16,ph:0,los:4,train:['sheep'],d:'Raises sheep. Send up to 3 villagers here to herd and butcher for steady food, or train sheep to hunt.'},
 dock:{n:'Dock',w:2,h:2,hp:1000,cost:{wood:150},tm:24,ph:0,drop:['food','wood'],los:7,train:['fishboat','merchant','cog','galley','torpboat','carrack','shipline','ironclad','dreadnought','submarine','destroyer','fireship','demoship','carrier'],tech:['nets','shipwright','carto'],water:1,any:1,d:'Build on the shore. Fishing boats and warships.'},
 barracks:{n:'Barracks',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:0,los:6,train:['spear','militia','champ'],tech:['t_pike','t_halberd','t_maa','t_long','ladders'],gar:10,d:'Trains infantry.'},
 range:{n:'Archery Range',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:0,los:6,train:['archer','xbow','arquebus'],tech:['t_earcher','t_musket','t_rifle','t_infantry','t_assault','t_modinf'],d:'Trains archers.'},
 stable:{n:'Stable',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:0,los:6,train:['scout','knight','dragoon','cuirassier'],tech:['t_lightcav','t_cavalier','t_paladin'],d:'Trains cavalry.'},
 sentry:{n:'Sentry Tower',w:1,h:1,hp:500,cost:{wood:100},tm:20,ph:0,los:10,arr:{n:1,r:6,a:4},gar:3,d:'Cheap lookout tower.'},
 outpost:{n:'Outpost',w:1,h:1,hp:300,cost:{wood:40},tm:10,ph:0,los:14,any:1,d:'Sees far. Can be built outside your territory.'},
 road:{n:'Stone Road',w:1,h:1,hp:250,cost:{stone:3},tm:3,ph:0,los:0,flat:1,road:1,any:1,nocap:1,d:'Drag it across a river and it becomes a bridge. Units move 35% faster on roads, and pick roads when finding their way. Drag to lay a road.'},
 pgate:{n:'Palisade Gate',w:3,h:1,hp:1100,cost:{wood:60},tm:14,ph:0,los:4,wall:1,gate:1,wood:1,any:1,nocap:1,d:'A wide timber gatehouse, three wall pieces long, with one big door. Your units pass, enemies cannot. Place it across a palisade to swap three pieces out; it turns to match the wall.'},
 station:{n:'Railway Station',w:2,h:2,hp:1500,cost:{wood:260,stone:140},tm:36,ph:6,los:6,tq:'railways',gar:16,train:['train','atrain','railgun'],station:1,d:'Needs the Railways research. Build one beside your track, and a second farther down the line. Goods trains then run between them for gold, and soldiers sent inside can ride to any station on the line.'},
 rail:{n:'Railway',w:1,h:1,hp:400,cost:{wood:4,stone:2},tm:4,ph:6,los:0,flat:1,road:1,any:1,nocap:1,tq:'railways',d:'Drag it across a river and it becomes a bridge. Needs the Railways research. Everything on the ground moves almost twice as fast along the track, and takes it when finding its way. Drag to lay a line.'},
 palisade:{n:'Palisade',w:1,h:1,hp:350,cost:{wood:3},tm:4,ph:0,los:2,wall:1,any:1,nocap:1,d:'Wooden wall.'},
 smith:{n:'Blacksmith',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:1,los:6,tech:['forge','iron','fletch','bodkin','scale','chain','barding','plate','blast','bracer','corned','matchlock','flintlock','rifling','smokeless','trenches','guided','composite'],d:'Attack and armor upgrades.'},
 market:{n:'Market',w:3,h:3,hp:1500,cost:{wood:300},tm:40,ph:1,los:6,train:['trader','spy'],tech:['caravan','guilds','banking','jointstock','railways','computers'],market:1,d:'Barter goods. Trade carts run between markets.'},
 temple:{n:'Monastery',w:3,h:3,hp:2000,cost:{stone:300},tm:40,ph:1,los:7,train:['monk'],tech:['herbal','printing','hospitals','penicillin'],gar:10,heal:3,d:'Trains monks. Heals units inside.'},
 workshop:{n:'Siege Workshop',w:3,h:3,hp:1500,cost:{wood:300},tm:40,ph:1,los:6,train:['ram','stower','mangonel','treb','bombard','fieldgun','gatling','aagun'],tech:['t_artillery','t_mg','t_howitzer','t_spg','t_rocket'],d:'Builds siege weapons.'},
 tower:{n:'Stone Tower',w:1,h:1,hp:1600,cost:{wood:100,stone:150},tm:40,ph:1,los:11,arr:{n:2,r:8,a:7},gar:5,d:'Strong tower. Garrison adds arrows.'},
 wall:{n:'Stone Wall',gar:2,arr:{n:0,r:6,a:6},w:1,h:1,hp:2200,cost:{stone:6},tm:6,ph:1,los:2,wall:1,any:1,nocap:1,d:'Thick stone wall.'},
 gate:{n:'Gate',gar:4,arr:{n:0,r:6,a:6},w:3,h:1,hp:4200,cost:{stone:80},tm:22,ph:1,los:4,wall:1,gate:1,any:1,nocap:1,d:'A gatehouse three wall pieces long with one big door. Your units pass, enemies cannot. Place it across a wall to swap three pieces out; it turns to match the wall.'},
 castle:{n:'Castle',w:4,h:4,hp:5000,cost:{stone:700},tm:150,ph:1,pop:20,los:12,arr:{n:4,r:9,a:9},train:['UU','HERO','treb','spy'],tech:['boil','murder','t_eliteuu','bastion','concrete'],gar:20,terr:12,d:'Fortress. Unique units and heroes. Claims territory.'},
 pier:{n:'Loading Dock',w:2,h:2,hp:900,cost:{wood:120},tm:18,ph:0,los:6,water:1,any:1,d:'Build on the shore. Land units board transport ships here, in good order, and nowhere else. Lose it and your army cannot sail until you build another. Ships can still unload on any beach.'},
 coastgun:{n:'Coastal Battery',w:2,h:2,hp:1700,cost:{stone:380,gold:300},tm:60,ph:7,los:15,arr:{n:1,r:14,a:85,kind:'ball',cd:5.5,fix:1,bon:{shp:160,sie:40}},d:'A great naval gun in a concrete emplacement. It outranges most warships and sinks landing ships before they reach the beach. Slow to fire, and weak against soldiers up close.'},
 btower:{n:'Bombard Tower',w:1,h:1,hp:2400,cost:{stone:220,gold:150},tm:50,ph:4,los:11,arr:{n:1,r:9,a:45,kind:'ball',cd:5,fix:1,bon:{sie:70,shp:35}},d:'A squat gun tower. Its cannon wrecks siege engines and ships. One slow, heavy shot.'},
 factory:{n:'Factory',w:3,h:3,hp:2600,cost:{wood:400,stone:300,gold:200},tm:60,ph:6,los:6,income:.8,train:['tank'],tech:['steam','assembly','t_mtank','massprod','t_mbt','t_ifv'],d:'Mills and machines turn out goods day and night: a steady stream of gold. Each extra factory adds a little less. In the Great War it builds tanks.'},
 airfield:{n:'Airfield',w:5,h:5,hp:2600,cost:{wood:350,gold:200},tm:50,ph:7,los:8,train:['biplane','bomber','transport','heli'],tech:['t_fighter','t_jet'],d:'A whole air base in one building: hangars, control tower, apron, helipads and two runways laid out in front (the outlined ground must be clear). Builds aircraft, which land here on their own, two at a time.'},
 sam:{n:'Missile Battery',w:2,h:2,hp:1800,cost:{stone:250,gold:350},tm:50,ph:9,los:14,arr:{n:1,r:13,a:75,kind:'shot',cd:2.5,fix:1,air:1},d:'Surface-to-air missiles. Shoots down aircraft from far away; it cannot fire at anything on the ground.'},
 wire:{n:'Barbed Wire',w:1,h:1,hp:260,cost:{wood:4},tm:2.5,ph:7,los:1,wall:1,any:1,nocap:1,d:'Cheap, quick to lay and stops soldiers dead, while your guns fire over it. Tanks crush it. Drag to lay a line.'},
 trench:{n:'Trench',w:1,h:1,hp:900,cost:{wood:60},tm:10,ph:7,los:7,arr:{n:0,r:7,a:14,kind:'shot',cd:1.1},gar:6,any:1,d:'A dug-in firing line. Empty it does nothing; every soldier you put inside fires from cover.'},
 minefield:{n:'Minefield',w:1,h:1,hp:60,cost:{wood:10,gold:25},tm:5,ph:8,los:0,flat:1,mine:1,any:1,nocap:1,d:'Buried mines the enemy cannot see. The first enemy soldier or vehicle to cross sets them off.'},
 bunker:{n:'Bunker',w:1,h:1,hp:2800,cost:{stone:250,gold:150},tm:45,ph:7,los:10,arr:{n:3,r:8,a:15,kind:'shot',cd:.7,fix:1},d:'A concrete machine-gun pillbox. Shreds soldiers who come near; tanks and artillery are needed to crack it.'},
 refinery:{n:'Oil Refinery',w:3,h:3,hp:2200,cost:{wood:300,stone:300,gold:300},tm:60,ph:7,los:6,income:.5,d:'Pumps oil for your tanks, aircraft and warships, and earns a little gold. Without oil, engines cost extra gold to build and your vehicles slow down.'},
 powerplant:{n:'Power Station',w:3,h:3,hp:2400,cost:{stone:500,gold:500},tm:70,ph:8,los:6,tech:['grid','nuclear'],d:'Electricity for the whole realm. Research the Electric Grid and Nuclear Power here.'},
 silo:{n:'Missile Silo',w:3,h:3,hp:2400,cost:{stone:450,gold:650},tm:80,ph:9,los:6,d:'Launches a long-range missile at any spot you have seen. Slow to reload and costly to fire; a Missile Battery near the target may shoot the missile down.'},
 radar:{n:'Radar Station',w:2,h:2,hp:1200,cost:{wood:200,stone:150,gold:250},tm:45,ph:8,los:22,d:'Sees a very long way in every direction, so nothing reaches you unannounced.'},
 wonder:{n:'Wonder',w:5,h:5,hp:6000,cost:{wood:1000,stone:1000,gold:1000},tm:300,ph:2,los:10,d:'A marvel of your age. Can win the game.'}
};
/* ---- the world moves on: as a player advances, old things go out of use ----
 ERA_NAME  what a building or unit is called from a phase on (shown in the human player's own era)
 ERA_TRAIN what a building trains from a phase on (highest phase reached wins; entries still go through the upgrade chain)
 ERA_CONV  [phase, [old unit types], successor]: on reaching the phase the old units turn into the successor and can no longer be trained
 ERA_BLD   [phase, old building, successor]: the same for buildings; the old one leaves the build menu
 Upgrade techs of the age before last are granted free on age-up, so nobody is more than one generation behind. */
const ERA_NAME={b:{tc:[[4,'Town Hall'],[6,'City Hall'],[8,'Government House']],house:[[4,'Town House'],[6,'Terraced House'],[8,'Family Home']],farmstead:[[4,'Farm']],storehouse:[[4,'Warehouse'],[6,'Goods Depot'],[8,'Supply Depot']],corral:[[6,'Stockyard']],well:[[4,'Water Pump'],[8,'Water Tower']],dock:[[6,'Harbour']],market:[[4,'Exchange'],[6,'Covered Market'],[8,'Shopping Centre']],range:[[5,'Musketry Range'],[6,'Firing Range']],stable:[[7,'Motor Pool']],smith:[[4,'Armoury'],[6,'Ironworks'],[8,'Arms Works']],temple:[[4,'Church'],[8,'Hospital']],workshop:[[4,'Gun Foundry'],[6,'Artillery Works'],[8,'Ordnance Depot']],castle:[[4,'Star Fort'],[6,'Fortress'],[8,'Military Base']],tower:[[4,'Watchtower'],[6,'Gun Tower'],[8,'Guard Tower']],outpost:[[6,'Observation Post'],[8,'Guard Post']],factory:[[8,'Manufacturing Plant']],wonder:[[6,'National Monument'],[8,'Space Programme']],wall:[[6,'Brick Wall'],[8,'Concrete Wall']],gate:[[6,'Iron Gate'],[8,'Checkpoint']],road:[[6,'Paved Road'],[8,'Asphalt Road']]},
 u:{villager:[[6,'Worker']],monk:[[4,'Priest'],[6,'Field Surgeon'],[8,'Medic']],trader:[[6,'Motor Lorry'],[8,'Cargo Truck']],fishboat:[[6,'Steam Trawler'],[8,'Trawler']],merchant:[[6,'Steam Freighter'],[8,'Container Ship']],cog:[[6,'Troop Ship'],[8,'Landing Ship']],torpboat:[[9,'Missile Boat']],wagon:[[6,'Supply Lorry'],[8,'Supply Truck']],h_english:[[4,"Duke of Marlborough"],[6,"Duke of Wellington"],[8,"Field Marshal Montgomery"]],h_french:[[4,"Marshal Turenne"],[6,"Napoleon Bonaparte"],[8,"Charles de Gaulle"]],h_germans:[[4,"Wallenstein"],[6,"Marshal Blucher"],[8,"Colonel Stauffenberg"]],h_castilians:[[4,"The Great Captain"],[6,"General Castanos"],[8,"Captain General"]],h_byzantines:[[4,"Lambros Katsonis"],[6,"Kolokotronis"],[8,"Marshal Papagos"]],h_saracens:[[4,"Ali Bey"],[6,"Emir Abdelkader"],[8,"Omar Mukhtar"]],h_vikings:[[4,"Gustavus Adolphus"],[6,"Marshal Bernadotte"],[8,"Max Manus"]],h_celts:[[4,"Owen Roe O'Neill"],[6,"Wolfe Tone"],[8,"Michael Collins"]],h_scots:[[4,"Marquess of Montrose"],[6,"Sir Colin Campbell"],[8,"Lord Lovat"]],h_japanese:[[4,"Tokugawa Ieyasu"],[6,"Saigo Takamori"],[8,"Admiral Togo"]],h_chinese:[[4,"Qi Jiguang"],[6,"Zuo Zongtang"],[8,"Sun Li-jen"]],h_mongols:[[4,"Altan Khan"],[6,"Sengge Rinchen"],[8,"Sukhbaatar"]],h_poles:[[4,"Jan Sobieski"],[6,"Tadeusz Kosciuszko"],[8,"General Anders"]],h_rus:[[4,"Alexander Suvorov"],[6,"Mikhail Kutuzov"],[8,"Marshal Zhukov"]],h_ottomans:[[4,"Suleiman the Magnificent"],[6,"Osman Pasha"],[8,"Marshal Cakmak"]],h_persians:[[4,"Nader Shah"],[6,"Abbas Mirza"],[8,"Sattar Khan"]],h_koreans:[[4,"Gwon Yul"],[6,"Eo Jae-yeon"],[8,"Kim Chwa-chin"]],h_malians:[[4,"Askia the Great"],[6,"Samori Ture"],[8,"Marshal of Mali"]],h_ethiopians:[[4,"Emperor Fasilides"],[6,"Menelik II"],[8,"Ras Abebe Aregai"]],king:[[6,'Field Marshal'],[8,'Supreme Commander']],spy:[[6,'Secret Agent']]}};
const ERA_TRAIN={tc:[[5,['villager','arquebus','wagon']]],barracks:[[5,['spear']],[6,['arquebus']],[7,['arquebus','engineer']],[8,['arquebus','bazooka','engineer']]],range:[[5,['arquebus']],[6,['gatling']],[7,['gatling','sniper']]],stable:[[6,['dragoon','cuirassier']],[7,['armcar']]],workshop:[[5,['bombard','fieldgun']],[6,['fieldgun']],[8,['fieldgun','aagun']]],castle:[[6,['HERO','spy']],[8,['HERO','spy','commando']]],
 dock:[[5,['fishboat','merchant','cog','carrack','shipline']],[6,['fishboat','merchant','cog','shipline','ironclad']],[7,['fishboat','merchant','cog','torpboat','ironclad','dreadnought']],[8,['fishboat','merchant','cog','torpboat','dreadnought','submarine','carrier','destroyer']]]};
const ERA_CONV=[[5,['archer','elitearcher','xbow'],'arquebus'],[5,['militia','manatarms','longsword','champ'],'spear'],[5,['ram','stower','mangonel','treb'],'bombard'],[5,['galley','fireship','demoship'],'carrack'],
 [6,['spear','pikeman','halberd','UUF'],'arquebus'],[6,['scout','lightcav','knight','cavalier','paladin','UUC'],'cuirassier'],[6,['bombard'],'fieldgun'],
 [7,['dragoon','cuirassier'],'armcar'],[7,['carrack','shipline'],'ironclad'],[8,['ironclad'],'dreadnought'],[9,['howitzer'],'spg']];
/* techs that leave the research menu (if not yet researched) once their subject is gone */
const TECH_OUT={forge:6,iron:6,blast:6,ladders:6,boil:6,spikes:6,t_eliteuu:6,barding:7};
/* gates are one building three tiles long; the 'v' twins are the same gate turned to run down the map */
for(const k of ['gate','pgate'])B[k+'v']=Object.assign({},B[k],{w:1,h:3,hidden:1,rot:k});
const stoneGate=t=>t==='gate'||t==='gatev',gateBase=t=>B[t].rot||t,wallDrag=d=>!!d.wall&&!d.gate;
ERA_NAME.b.gatev=ERA_NAME.b.gate;
const ERA_BLD=[[4,'palisade','wall'],[4,'pgate','gate'],[4,'pgatev','gatev'],[4,'sentry','tower'],[7,'btower','bunker']];
const eraPick=(list,ph)=>{let r=null;if(list)for(const [p,v] of list)if(ph>=p)r=v;return r};
const BUILD_TABS={eco:['house','farmstead','storehouse','field','road','rail','station','corral','well','dock','market','factory','refinery','powerplant','tc','wonder'],mil:['barracks','range','stable','smith','temple','workshop','airfield','castle'],def:['radar','sam','silo','palisade','pgate','sentry','outpost','wall','gate','wire','trench','minefield','tower','btower','bunker','coastgun']};

/* ---------- technologies ---------- */
const TECH={
 town:{n:'Town Phase',ph:0,cost:{food:500,wood:400},tm:60,up:1,need:5,d:'Needs 5 buildings. Unlocks smiths, markets, monasteries, castles, siege and stone walls.'},
 city:{n:'City Phase',ph:1,cost:{stone:600,gold:600},tm:80,up:2,need:4,d:'Needs 4 Town-phase buildings. Unlocks knights, champions, heroes and wonders. Stone buildings, +10% building health.'},
 kingdom:{n:'Kingdom Phase',ph:2,cost:{food:1200,stone:800,gold:1000},tm:100,up:3,need:8,d:'Needs 8 Town-phase buildings. Grand architecture, +15% more building health and the best upgrades.'},
 renaissance:{n:'Renaissance',ph:3,cost:{food:1500,stone:500,gold:1500},tm:120,up:4,need:10,d:'Needs 10 Town-phase buildings. The age of gunpowder and learning: arquebusiers, bombards, carracks, bombard towers and the printing press.'},
 printing:{n:'Printing Press',ph:4,cost:{wood:300,gold:400},tm:60,ic:'brick',d:'Knowledge spreads: upgrades cost 15% less.',fx:m=>{m.techCost*=.85}},
 corned:{n:'Corned Powder',ph:4,cost:{food:400,gold:400},tm:60,ic:'arrow',d:'Gunpowder units +4 attack.',fx:m=>{m.gunAtk+=4}},
 matchlock:{n:'Matchlock',ph:4,cost:{food:350,gold:300},tm:50,ic:'arrow',d:'Arquebusiers reload 20% faster.',fx:m=>{m.gunRate*=.8}},
 bastion:{n:'Bastions',ph:4,cost:{wood:400,stone:600},tm:70,ic:'brick',d:'Low, angled walls built to shrug off cannon: buildings +25% health.',fx:m=>{m.bhp+=.25}},
 carto:{n:'Cartography',ph:4,cost:{food:300,gold:300},tm:50,ic:'wheel',d:'Ships +20% health; trade earns 20% more.',fx:m=>{m.hp.shp+=.2;m.trade+=.2}},
 imperial:{n:'Imperial Phase',ph:4,cost:{food:2200,stone:800,gold:2200},tm:140,up:5,need:12,d:'Needs 12 Town-phase buildings. The age of muskets and empires: musketeers, dragoons, field guns and ships of the line.'},
 t_musket:{n:'Musketeer',ph:5,cost:{food:500,gold:400},tm:60,ic:'arrow',upg:{from:'arquebus',to:'musketeer'},d:'Arquebusiers become Musketeers: flintlocks fire faster, and bayonets stop cavalry.'},
 flintlock:{n:'Flintlock',ph:5,cost:{food:450,gold:400},tm:60,ic:'arrow',d:'Guns fire 15% faster and reach 1 tile farther.',fx:m=>{m.gunRate*=.85;m.gunRng=(m.gunRng||0)+1}},
 drill:{n:'Military Drill',ph:5,cost:{food:600,gold:400},tm:60,ic:'sword',d:'Soldiers train 20% faster; infantry march 10% faster.',fx:m=>{m.train+=.2;m.spd.inf+=.1}},
 enclosure:{n:'Enclosure',ph:5,cost:{food:500,wood:400},tm:60,ic:'wheat',req:'crop',d:'Fields +25%.',fx:m=>{m.rate.farm+=.25}},
 jointstock:{n:'Joint-Stock Company',ph:5,cost:{food:500,gold:500},tm:60,ic:'wheel',req:'banking',d:'Trade earns 30% more.',fx:m=>{m.trade+=.3}},
 industrial:{n:'Industrial Phase',ph:5,cost:{food:3000,stone:1000,gold:3000},tm:160,up:6,need:14,d:'Needs 14 Town-phase buildings. The age of steam and iron: riflemen, rifled artillery, Gatling guns, ironclads and factories.'},
 t_rifle:{n:'Rifleman',ph:6,cost:{food:650,gold:550},tm:70,ic:'arrow',req:'t_musket',upg:{from:'musketeer',to:'rifleman'},d:'Musketeers become Riflemen: longer range, faster fire.'},
 t_artillery:{n:'Rifled Artillery',ph:6,cost:{wood:500,gold:650},tm:70,ic:'arrow',upg:{from:'fieldgun',to:'artillery'},d:'Field Guns become Rifled Artillery: far longer range and a much heavier shell.'},
 rifling:{n:'Rifling',ph:6,cost:{food:550,gold:500},tm:60,ic:'arrow',d:'Gunpowder units +5 attack.',fx:m=>{m.gunAtk+=5}},
 steam:{n:'Steam Engine',ph:6,cost:{wood:500,gold:500},tm:70,ic:'wheel',d:'Steam pumps and saws: wood, stone and gold +20%, and factories earn 25% more.',fx:m=>{m.rate.wood+=.2;m.rate.stone+=.2;m.rate.gold+=.2;m.factory=(m.factory||1)*1.25}},
 railways:{n:'Railways',ph:6,cost:{wood:500,gold:600},tm:70,ic:'wheel',req:'jointstock',d:'Trade earns 40% more, trade carts move much faster, and you can lay Railway track (Economy tab) that speeds everything on the ground.',fx:m=>{m.trade+=.4;m.spd.trd+=.4}},
 reaper:{n:'Mechanical Reaper',ph:6,cost:{food:600,wood:500},tm:60,ic:'wheat',req:'enclosure',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 hospitals:{n:'Field Hospitals',ph:6,cost:{food:500,gold:400},tm:60,ic:'wheat',req:'herbal',d:'Monks and buildings heal 50% faster.',fx:m=>{m.heal+=.5}},
 greatwar:{n:'Great War Phase',ph:6,cost:{food:3500,stone:1200,gold:3500},tm:170,up:7,need:16,d:'Needs 16 Town-phase buildings. The twentieth century begins: infantry with bolt-action rifles, machine guns, howitzers, tanks, aircraft and dreadnoughts.'},
 t_infantry:{n:'Infantryman',ph:7,cost:{food:750,gold:650},tm:70,ic:'arrow',req:'t_rifle',upg:{from:'rifleman',to:'infantry'},d:'Riflemen become Infantrymen: bolt-action rifles fire faster and farther.'},
 t_mg:{n:'Machine Gun',ph:7,cost:{wood:500,gold:700},tm:70,ic:'arrow',upg:{from:'gatling',to:'mgun'},d:'Gatling Guns become Machine Guns: faster fire, longer range.'},
 t_howitzer:{n:'Howitzer',ph:7,cost:{wood:600,gold:750},tm:70,ic:'arrow',req:'t_artillery',upg:{from:'artillery',to:'howitzer'},d:'Rifled Artillery becomes Howitzers: longer range and a far heavier shell.'},
 smokeless:{n:'Smokeless Powder',ph:7,cost:{food:600,gold:600},tm:60,ic:'arrow',req:'rifling',d:'Gunpowder units +4 attack and +1 range.',fx:m=>{m.gunAtk+=4;m.gunRng=(m.gunRng||0)+1}},
 trenches:{n:'Trenches',ph:7,cost:{food:500,wood:500},tm:60,ic:'brick',d:'Soldiers dig in: +3 armour against arrows and bullets.',fx:m=>{m.arm[1]+=3}},
 concrete:{n:'Reinforced Concrete',ph:7,cost:{wood:500,stone:700},tm:70,ic:'brick',req:'bastion',d:'Buildings +30% health.',fx:m=>{m.bhp+=.3}},
 assembly:{n:'Assembly Line',ph:7,cost:{wood:600,gold:600},tm:70,ic:'wheel',req:'steam',d:'Factories earn 30% more gold.',fx:m=>{m.factory=(m.factory||1)*1.3}},
 fertilizer:{n:'Fertiliser',ph:7,cost:{food:600,gold:500},tm:60,ic:'wheat',req:'reaper',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 worldwar:{n:'World War Phase',ph:7,cost:{food:4000,stone:1500,gold:4000},tm:180,up:8,need:18,d:'Needs 18 Town-phase buildings. Total war: assault troopers, medium tanks, fighters, bombers, submarines, anti-aircraft guns and radar.'},
 t_assault:{n:'Assault Trooper',ph:8,cost:{food:850,gold:750},tm:70,ic:'arrow',req:'t_infantry',upg:{from:'infantry',to:'smg'},d:'Infantrymen become Assault Troopers with submachine guns: far faster fire.'},
 t_mtank:{n:'Medium Tank',ph:8,cost:{wood:700,gold:900},tm:80,ic:'arrow',upg:{from:'tank',to:'mtank'},d:'Tanks become Medium Tanks: faster, tougher, with a longer gun.'},
 t_fighter:{n:'Fighter',ph:8,cost:{wood:600,gold:850},tm:80,ic:'arrow',upg:{from:'biplane',to:'fighter'},d:'Biplanes become Fighters: much faster and deadlier.'},
 massprod:{n:'Mass Production',ph:8,cost:{wood:700,gold:700},tm:70,ic:'wheel',req:'assembly',d:'Units are built 25% faster and factories earn 20% more.',fx:m=>{m.train+=.25;m.factory=(m.factory||1)*1.2}},
 tractors:{n:'Tractors',ph:8,cost:{food:700,gold:600},tm:60,ic:'wheat',req:'fertilizer',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 penicillin:{n:'Penicillin',ph:8,cost:{food:600,gold:600},tm:60,ic:'wheat',req:'hospitals',d:'Monks and buildings heal 50% faster.',fx:m=>{m.heal+=.5}},
 modern:{n:'Modern Phase',ph:8,cost:{food:4500,stone:1800,gold:4500},tm:190,up:9,need:20,d:'Needs 20 Town-phase buildings. The present day: modern infantry, main battle tanks, rocket artillery, jets, attack helicopters, missile destroyers and missile batteries.'},
 t_modinf:{n:'Modern Infantry',ph:9,cost:{food:950,gold:850},tm:70,ic:'arrow',req:'t_assault',upg:{from:'smg',to:'marine'},d:'Assault Troopers become Modern Infantry: assault rifles and body armour.'},
 t_mbt:{n:'Main Battle Tank',ph:9,cost:{wood:800,gold:1100},tm:80,ic:'arrow',req:'t_mtank',upg:{from:'mtank',to:'mbt'},d:'Medium Tanks become Main Battle Tanks.'},
 t_jet:{n:'Jet Fighter',ph:9,cost:{wood:700,gold:1100},tm:80,ic:'arrow',req:'t_fighter',upg:{from:'fighter',to:'jet'},d:'Fighters become Jet Fighters: faster and far deadlier.'},
 t_spg:{n:'Self-Propelled Guns',ph:8,cost:{wood:650,gold:850},tm:75,ic:'arrow',req:'t_howitzer',upg:{from:'howitzer',to:'spg'},d:'Howitzers become self-propelled guns.'},
 t_rocket:{n:'Rocket Artillery',ph:9,cost:{wood:700,gold:950},tm:80,ic:'arrow',req:'t_spg',upg:{from:'spg',to:'rocket'},d:'Self-propelled guns become Rocket Artillery: longer range, a wider blast and wheels of their own.'},
 guided:{n:'Guided Munitions',ph:9,cost:{food:700,gold:800},tm:70,ic:'arrow',req:'smokeless',d:'Gunpowder units +6 attack and +1 range.',fx:m=>{m.gunAtk+=6;m.gunRng=(m.gunRng||0)+1}},
 composite:{n:'Body Armour',ph:9,cost:{food:700,gold:700},tm:70,ic:'brick',req:'trenches',d:'Soldiers +2 armour, and +3 against arrows and bullets.',fx:m=>{m.arm[0]+=2;m.arm[1]+=3}},
 t_ifv:{n:'Infantry Fighting Vehicle',ph:9,cost:{wood:600,gold:900},tm:70,ic:'arrow',upg:{from:'armcar',to:'ifv'},d:'Armoured Cars become Infantry Fighting Vehicles.'},
 grid:{n:'Electric Grid',ph:8,cost:{stone:500,gold:700},tm:70,ic:'wheel',d:'Power lines to every workshop: units are built 20% faster and factories earn 20% more.',fx:m=>{m.train+=.2;m.factory=(m.factory||1)*1.2}},
 nuclear:{n:'Nuclear Power',ph:9,cost:{stone:800,gold:1000},tm:90,ic:'wheel',req:'grid',d:'Cheap power for every machine: factories earn 40% more.',fx:m=>{m.factory=(m.factory||1)*1.4}},
 greenrev:{n:'Green Revolution',ph:9,cost:{food:800,gold:700},tm:60,ic:'wheat',req:'tractors',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 computers:{n:'Computers',ph:9,cost:{wood:600,gold:900},tm:70,ic:'wheel',req:'railways',d:'Trade earns 40% more and gold income rises 20%.',fx:m=>{m.trade+=.4;m.rate.gold+=.2}},
 loom:{n:'Loom',ph:0,cost:{gold:50},tm:20,ic:'shield',d:'Villagers +20 health and +1/+2 armor.',fx:m=>{m.vhp+=20;m.varm[0]+=1;m.varm[1]+=2}},
 treadmill:{n:'Treadmill Crane',ph:0,cost:{wood:200},tm:30,ic:'brick',d:'Everyone builds 20% faster.',fx:m=>{m.build+=.2}},
 wheel:{n:'Wheelbarrow',ph:1,cost:{food:200,wood:100},tm:40,ic:'wheel',d:'Villagers 10% faster, carry +5.',fx:m=>{m.vspd+=.1;m.carry+=5}},
 masonry:{n:'Masonry',ph:1,cost:{wood:200,stone:200},tm:40,ic:'brick',d:'Buildings +20% health.',fx:m=>{m.bhp+=.2}},
 conscript:{n:'Conscription',ph:2,cost:{food:500,gold:300},tm:60,ic:'sword',d:'Units train 25% faster.',fx:m=>{m.train+=.25}},
 architecture:{n:'Architecture',ph:2,cost:{wood:400,stone:300},tm:60,ic:'brick',req:'masonry',d:'Buildings +20% more health.',fx:m=>{m.bhp+=.2}},
 gather:{n:'Wicker Baskets',ph:0,cost:{food:100,wood:100},tm:20,ic:'wheat',d:'Berries and hunting +25%.',fx:m=>{m.rate.berry+=.25;m.rate.hunt+=.25}},
 collar:{n:'Horse Collar',ph:0,cost:{food:200,wood:100},tm:30,ic:'wheat',d:'Fields +20%.',fx:m=>{m.rate.farm+=.2}},
 plow:{n:'Heavy Plow',ph:1,cost:{food:300,wood:200},tm:40,ic:'wheat',req:'collar',d:'Fields +25%.',fx:m=>{m.rate.farm+=.25}},
 axe:{n:'Double-Bit Axe',ph:0,cost:{food:150,wood:100},tm:25,ic:'axe',d:'Wood +25%.',fx:m=>{m.rate.wood+=.25}},
 saw:{n:'Bow Saw',ph:1,cost:{food:300,wood:200},tm:40,ic:'axe',req:'axe',d:'Wood +25%.',fx:m=>{m.rate.wood+=.25}},
 stonem:{n:'Stone Mining',ph:0,cost:{food:150,wood:100},tm:25,ic:'picks',d:'Stone +25%.',fx:m=>{m.rate.stone+=.25}},
 goldm:{n:'Gold Mining',ph:0,cost:{food:150,wood:100},tm:25,ic:'pickg',d:'Gold +25%.',fx:m=>{m.rate.gold+=.25}},
 goldm2:{n:'Shaft Mining',ph:1,cost:{food:300,wood:200},tm:40,ic:'pickg',req:'goldm',d:'Gold and stone +25%.',fx:m=>{m.rate.gold+=.25;m.rate.stone+=.25}},
 nets:{n:'Fishing Nets',ph:0,cost:{food:100,wood:150},tm:25,ic:'wheat',d:'Fishing +30%.',fx:m=>{m.rate.fish+=.3}},
 shipwright:{n:'Shipwright',ph:1,cost:{wood:300,gold:100},tm:40,ic:'wheel',d:'Ships +25% health and +1 armor.',fx:m=>{m.hp.shp+=.25;m.armT.shp+=1}},
 forge:{n:'Forging',ph:1,cost:{food:200,gold:100},tm:30,ic:'sword',d:'Melee units +1 attack.',fx:m=>{m.atk.m+=1}},
 iron:{n:'Iron Casting',ph:2,cost:{food:300,gold:200},tm:45,ic:'sword',req:'forge',d:'Melee units +2 attack.',fx:m=>{m.atk.m+=2}},
 fletch:{n:'Fletching',ph:1,cost:{food:200,gold:100},tm:30,ic:'arrow',d:'Archers, towers and ships +1 attack, +1 range.',fx:m=>{m.atk.p+=1;m.rng+=1}},
 bodkin:{n:'Bodkin Arrow',ph:2,cost:{food:300,gold:200},tm:45,ic:'arrow',req:'fletch',d:'Ranged +2 attack.',fx:m=>{m.atk.p+=2}},
 scale:{n:'Scale Armor',ph:1,cost:{food:200,gold:100},tm:30,ic:'shield',d:'Soldiers +1/+1 armor.',fx:m=>{m.arm[0]++;m.arm[1]++}},
 chain:{n:'Chain Mail',ph:2,cost:{food:300,gold:200},tm:45,ic:'shield',req:'scale',d:'Soldiers +2/+2 armor.',fx:m=>{m.arm[0]+=2;m.arm[1]+=2}},
 barding:{n:'Horse Barding',ph:2,cost:{food:300,gold:250},tm:45,ic:'shield',d:'Cavalry +25% health.',fx:m=>{m.hp.cav+=.25}},
 caravan:{n:'Caravan',ph:1,cost:{food:200,gold:150},tm:30,ic:'wheel',d:'Trade carts +25% gold and faster.',fx:m=>{m.trade+=.25;m.spd.trd+=.25}},
 guilds:{n:'Guilds',ph:2,cost:{food:300,gold:200},tm:40,ic:'brick',d:'Better barter prices.',fx:m=>{m.barter*=.5}},
 royal:{n:'Royal Treasury',ph:3,cost:{food:600,gold:600},tm:60,ic:'pickg',d:'Units cost 10% less and train 15% faster.',fx:m=>{m.train+=.15;m.cost.all=(m.cost.all||1)*.9}},
 hoardings:{n:'Hoardings',ph:3,cost:{wood:500,stone:400},tm:60,ic:'brick',req:'architecture',d:'Buildings +25% health. Towers and castles shoot 1 more arrow.',fx:m=>{m.bhp+=.25;m.towerArr+=1}},
 ladders:{n:'Siege Ladders',ph:2,cost:{food:200,wood:150},tm:40,ic:'brick',d:'Your foot soldiers can climb enemy walls with ladders (slowly).',fx:m=>{m.ladders=1}},
 plate:{n:'Plate Armor',ph:3,cost:{food:400,gold:350},tm:60,ic:'shield',req:'chain',d:'Soldiers +2/+3 armor.',fx:m=>{m.arm[0]+=2;m.arm[1]+=3}},
 blast:{n:'Blast Furnace',ph:3,cost:{food:400,gold:300},tm:60,ic:'sword',req:'iron',d:'Melee units +2 attack.',fx:m=>{m.atk.m+=2}},
 bracer:{n:'Bracer',ph:3,cost:{food:400,gold:300},tm:60,ic:'arrow',req:'bodkin',d:'Ranged +1 attack and +1 range.',fx:m=>{m.atk.p+=1;m.rng+=1}},
 crop:{n:'Crop Rotation',ph:3,cost:{food:400,wood:300},tm:50,ic:'wheat',req:'plow',d:'Fields +25%.',fx:m=>{m.rate.farm+=.25}},
 twoman:{n:'Two-Man Saw',ph:3,cost:{food:400,wood:300},tm:50,ic:'axe',req:'saw',d:'Wood +25%.',fx:m=>{m.rate.wood+=.25}},
 deepmine:{n:'Deep Mining',ph:3,cost:{food:400,wood:300},tm:50,ic:'picks',req:'goldm2',d:'Gold and stone +25%.',fx:m=>{m.rate.gold+=.25;m.rate.stone+=.25}},
 banking:{n:'Banking',ph:3,cost:{food:400,gold:300},tm:50,ic:'wheel',req:'caravan',d:'Trade carts +30% gold.',fx:m=>{m.trade+=.3}},
 spikes:{n:'Spiked Palisades',ph:1,cost:{wood:250,gold:50},tm:30,ic:'shield',d:'Enemies right next to your walls, palisades and gates take damage over time.',fx:m=>{m.spikes=1}},
 boil:{n:'Boiling Oil',ph:1,cost:{wood:200,gold:200},tm:40,ic:'shield',d:'Towers, castles and gates scald enemies right next to them.',fx:m=>{m.boil=1}},
 murder:{n:'Murder Holes',ph:2,cost:{stone:200,gold:200},tm:45,ic:'arrow',d:'Towers and castles shoot 1 more arrow and reach 2 tiles farther.',fx:m=>{m.towerArr+=1;m.towerRng=(m.towerRng||0)+2}},
 t_pike:{n:'Pikeman',ph:1,cost:{food:160,wood:90},tm:35,ic:'shield',upg:{from:'spear',to:'pikeman'},d:'Spearmen become Pikemen: more health, armor and bonus against cavalry.'},
 t_halberd:{n:'Halberdier',ph:3,cost:{food:300,wood:200},tm:45,ic:'shield',req:'t_pike',upg:{from:'pikeman',to:'halberd'},d:'Pikemen become Halberdiers.'},
 t_maa:{n:'Man-at-Arms',ph:1,cost:{food:100,gold:40},tm:30,ic:'sword',upg:{from:'militia',to:'manatarms'},d:'Swordsmen become Men-at-Arms.'},
 t_long:{n:'Long Swordsman',ph:2,cost:{food:200,gold:65},tm:40,ic:'sword',req:'t_maa',upg:{from:'manatarms',to:'longsword'},d:'Men-at-Arms become Long Swordsmen.'},
 t_earcher:{n:'Elite Archer',ph:2,cost:{food:180,gold:100},tm:40,ic:'arrow',upg:{from:'archer',to:'elitearcher'},d:'Archers become Elite Archers: more range and attack.'},
 t_lightcav:{n:'Light Cavalry',ph:1,cost:{food:150,gold:50},tm:30,ic:'sword',upg:{from:'scout',to:'lightcav'},d:'Scout Riders become Light Cavalry.'},
 t_cavalier:{n:'Cavalier',ph:2,cost:{food:300,gold:300},tm:45,ic:'shield',upg:{from:'knight',to:'cavalier'},d:'Knights become Cavaliers.'},
 t_paladin:{n:'Paladin',ph:3,cost:{food:600,gold:500},tm:55,ic:'shield',req:'t_cavalier',upg:{from:'cavalier',to:'paladin'},d:'Cavaliers become Paladins.'},
 t_eliteuu:{n:'Elite Unique Unit',ph:2,cost:{food:600,gold:450},tm:50,ic:'shield',d:'Your unique unit gets 25% more health and attack.',fx:m=>{m.eliteUU=1}},
 herbal:{n:'Herbal Medicine',ph:1,cost:{gold:200},tm:30,ic:'wheat',d:'Monks and buildings heal 50% faster.',fx:m=>{m.heal+=.5}}
};
const RATE={berry:.55,farm:.45,wood:.6,gold:.45,stone:.45,hunt:1.2,fish:.6,iron:.36,horse:.3};
const RT={wood:1,gold:2,stone:3,food:4,fish:5,iron:6,horse:7},RTN=['','wood','gold','stone','food','food','iron','horse'];
const RAMT=[0,200,1500,1200,200,400,960,140];
const viewPhase=()=>{try{return P&&P[0]?P[0].phase||0:0}catch(_){return 0}};
/* researches that keep their effect but take a period name in later ages */
ERA_NAME.t={hoardings:[[6,'Reinforced Masonry'],[8,'Reinforced Concrete']],plate:[[6,'Steel Breastplates']],bracer:[[6,'Marksmanship']],royal:[[6,'State Treasury'],[8,'National Bank']],twoman:[[6,'Steam Sawmill']],crop:[[6,'Scientific Farming']],banking:[[6,'Central Bank']],drill:[[8,'Basic Training']],bastion:[[7,'Fortified Lines']],carto:[[7,'Aerial Survey']]};
function eraNames(){for(const [tab,map] of [[B,ERA_NAME.b],[U,ERA_NAME.u],[TECH,ERA_NAME.t]])for(const k in map){const d=tab[k];if(!d||d._n)continue;d._n=d.n;delete d.n;Object.defineProperty(d,'n',{enumerable:true,configurable:true,get(){return eraPick(map[k],viewPhase())||this._n},set(v){this._n=v}})}
 for(const [ph,from] of ERA_BLD)if(B[from])B[from].out=ph}
eraNames();
const newMods=()=>({vhp:0,varm:[0,0],vspd:0,carry:10,bhp:1,build:1,train:1,rate:{berry:0,farm:0,wood:0,gold:0,stone:0,hunt:0,fish:0},atk:{m:0,p:0},rng:0,arcRng:0,arm:[0,0],armT:{shp:0},
 hp:{cav:0,shp:0},spd:{inf:0,cav:0,trd:0},citGather:0,cost:{},shipCost:1,techCost:1,trade:1,barter:1,heal:1,towerArr:0,infRate:1,extraVil:0,gunAtk:0,gunRate:1});
/* ---------- v120: new units and buildings (behaviour in p10zf_v120.js) ---------- */
Object.assign(U,{
 theli:{n:'Transport Helicopter',hp:380,atk:0,at:'p',rng:0,arm:[2,8],spd:3,los:11,cost:{wood:200,gold:380},tm:34,ph:9,tag:'shp',rate:1,nav:1,air:1,lift:6,look:'galley',d:'Carries six soldiers. Send soldiers to it to board, fly it anywhere over land, and use Set down to land them.'},
 drone:{n:'Recon Drone',hp:90,atk:0,at:'p',rng:0,arm:[0,2],spd:4,los:15,cost:{gold:160},tm:18,ph:9,tag:'shp',rate:1,nav:1,air:1,look:'galley',d:'Unarmed eye in the sky. Send it somewhere and it circles there, showing you everything below.'},
 minesweeper:{n:'Minesweeper',hp:420,atk:8,at:'p',rng:5,arm:[3,8],spd:2,los:10,cost:{wood:180,gold:140},tm:26,ph:7,tag:'shp',rate:1.4,bon:{shp:6},nav:1,gun:1,sweep:1,sonar:1,look:'galley',d:'Finds and clears enemy sea mines nearby, and its sonar hears submarines.'},
 repairship:{n:'Repair Ship',hp:520,atk:0,at:'p',rng:0,arm:[3,8],spd:1.7,los:8,cost:{wood:260,gold:200},tm:30,ph:7,tag:'shp',rate:1,nav:1,fixer:1,look:'cog',d:'A floating workshop. Ships near it are repaired at sea, so a fleet can stay out.'},
 flamer:{n:'Flamethrower',hp:120,atk:20,at:'m',rng:2,arm:[2,3],spd:1.15,los:7,cost:{food:80,gold:95},tm:22,ph:7,tag:'inf',rate:1.1,bon:{bld:14},gun:1,flame:1,look:'musketeer',d:'Short range, but burns out bunkers, trenches, towers and anything with soldiers inside. Weak in the open.'},
 amtank:{n:'Amphibious Tank',hp:400,atk:22,at:'p',rng:5,arm:[6,20],spd:1.3,los:8,cost:{wood:220,gold:400},tm:38,ph:8,tag:'sie',rate:2.2,bon:{bld:25,inf:3,arc:3},gun:1,amph:1,look:'bombard',d:'A light tank that swims. It crosses water on its own, slowly, and comes ashore with the landing ships.'},
 motorbike:{n:'Scout Motorcycle',hp:120,atk:6,at:'p',rng:4,arm:[1,4],spd:3.4,los:13,cost:{food:60,gold:90},tm:16,ph:7,tag:'cav',rate:.9,gun:1,look:'scout',d:'The fastest thing on the ground. Sees far, fights badly.'},
 dozer:{n:'Armoured Bulldozer',hp:600,atk:0,at:'m',rng:0,arm:[10,30],spd:1.1,los:6,cost:{wood:250,gold:250},tm:34,ph:7,tag:'sie',rate:1,doze:1,look:'ram',d:'Ploughs a way through forest, flattens barbed wire and fills in enemy trenches as it drives.'},
 jammer:{n:'Radio Jammer',hp:220,atk:0,at:'m',rng:0,arm:[3,10],spd:1.4,los:8,cost:{wood:200,gold:420},tm:34,ph:9,tag:'sie',rate:1,jam:10,look:'bombard',d:'Nothing can be called in within 10 tiles of it: no barrages, air strikes, satellite passes or missiles. Enemy radar nearby goes blind.'}});
Object.assign(B,{
 seamine:{n:'Sea Mine',w:1,h:1,hp:60,cost:{wood:15,gold:30},tm:5,ph:7,los:0,flat:1,mine:1,smine:1,water:1,deepok:1,any:1,nocap:1,d:'Floats just under the surface where the enemy cannot see it. The first enemy ship to cross it is holed. Minesweepers clear them.'},
 lighthouse:{n:'Lighthouse',w:1,h:1,hp:900,cost:{stone:150,wood:50},tm:35,ph:1,los:20,d:'Sees a very long way. Put one on the coast and no fleet reaches you unannounced.'},
 tunnel:{n:'Tunnel Entrance',w:1,h:1,hp:500,cost:{wood:120,stone:80},tm:30,ph:7,los:3,any:1,tun:1,nocap:1,d:'Build two and they join up underground. Send foot soldiers to one entrance and they come out of the other.'},
 oilrig:{n:'Oil Rig',w:2,h:2,hp:1500,cost:{wood:350,gold:300},tm:55,ph:7,los:8,water:1,deepok:1,deeponly:1,any:1,rig:1,income:.4,d:'Pumps oil from under the sea. Build it on open water away from the shore. Works like a refinery, so guard it.'},
 cmdpost:{n:'Command Post',w:2,h:2,hp:1400,cost:{wood:250,stone:150,gold:300},tm:45,ph:8,los:9,d:'Radio link to the guns and the air force. Calls in an artillery barrage or an air strike on any spot you can see, and later a satellite pass.'},
 cipher:{n:'Code-breaking Station',w:2,h:2,hp:1100,cost:{wood:200,gold:400},tm:50,ph:8,los:6,d:'Reads enemy signals. Warns you when a rival is gathering an attack, loading an invasion fleet, sending paratroopers or aiming a missile.'},
 canal:{n:'Canal',w:1,h:1,hp:200,cost:{wood:20,stone:30},tm:14,ph:6,los:1,flat:1,any:1,nocap:1,canal:1,d:'Dig through a neck of land, one piece at a time starting from the water. When a piece is finished the sea flows in and ships can pass.'},
 dam:{n:'Dam',w:1,h:1,hp:1600,cost:{stone:300,wood:100},tm:50,ph:6,los:4,any:1,dam:1,d:'Build it on a ford. Open the sluices, or let the enemy break it, and every ford on the map floods for a minute: nothing crosses on foot.'}});
BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('powerplant')+1,0,'oilrig','canal','dam');BUILD_TABS.mil.splice(BUILD_TABS.mil.indexOf('castle'),0,'cmdpost','cipher');BUILD_TABS.def.push('lighthouse','tunnel','seamine');
B.airfield.train.push('theli','drone');B.dock.train.push('minesweeper','repairship');B.factory.train.push('amtank','dozer','jammer');
for(const [ph,l] of ERA_TRAIN.barracks)if(ph>=7)l.push('flamer');for(const [ph,l] of ERA_TRAIN.stable)if(ph>=7)l.push('motorbike');for(const [ph,l] of ERA_TRAIN.dock)if(ph>=7)l.push('minesweeper','repairship');

/* ---------- state ---------- */
let ter,resT,resA,block,occ,explored,vis,terr,treeK,gS,par,seen,closed;
let elevL=null,cliffM=null;
function alloc(w,h){W=w;H=h;N=w*h;ter=new Uint8Array(N);elevL=new Uint8Array(N);cliffM=new Uint8Array(N);resT=new Uint8Array(N);resA=new Float32Array(N);block=new Uint8Array(N);occ=new Int32Array(N);explored=new Uint8Array(N);vis=new Uint8Array(N);terr=new Uint8Array(N);treeK=new Uint8Array(N);
 gS=new Float32Array(N);par=new Int32Array(N);seen=new Int32Array(N);closed=new Int32Array(N);fogCv.width=W;fogCv.height=H;fogImg=fogCtx.createImageData(W,H)}
let S=null,P=[],units=[],blds=[],animals=[],ents=new Map(),projs=[],fx=[],rubble=[];
let sel=[],placing=null,running=false,paused=false,boxMode=false,cmdMode=null;
const cam={x:0,y:0,z:1};
const groundCv=document.createElement('canvas'),fogCv=document.createElement('canvas');const fogCtx=fogCv.getContext('2d');let fogImg=null;

/* ---------- helpers ---------- */
const costOf=(p,c,kind,key)=>{const o={};let f=1;if(kind==='u'){const d=U[key];f=(p.m.cost[key]||1)*(p.m.cost.all||1);if(d.tag==='shp'&&!d.air)f*=p.m.shipCost}else if(kind==='t')f=p.m.techCost;for(const r in c)o[r]=Math.round(c[r]*f);return stratCost(p,o,kind,key)};
const afford=(p,c)=>R4.every(r=>(p.res[r]||0)>=(c[r]||0))&&(!c.iron||(p.res.iron||0)>=c.iron)&&(!c.horse||(p.res.horse||0)>=c.horse)&&(!c.oil||(p.res.oil||0)>=c.oil);
const pay=(p,c)=>{for(const r in c)p.res[r]-=c[r]};
const refund=(p,c,f=1)=>{for(const r in c)p.res[r]+=Math.floor(c[r]*f)};
const ec=e=>e.k==='b'?{x:e.x+e.w/2,y:e.y+e.h/2}:{x:e.x,y:e.y};
function rectDist(px,py,x,y,w,h){const dx=Math.max(x-px,0,px-(x+w)),dy=Math.max(y-py,0,py-(y+h));return Math.hypot(dx,dy)}
const edist=(u,e)=>e.k==='b'?rectDist(u.x,u.y,e.x,e.y,e.w,e.h):Math.hypot(u.x-e.x,u.y-e.y)-(e.r||.3);
const ud=u=>U[u.type];
const isMil=u=>{const t=ud(u).tag;return t!=='vil'&&t!=='mon'&&t!=='trd'&&t!=='kng'&&!(u.type==='fishboat')&&t!=='ani'};
const canFight=u=>ud(u).atk>0&&u.type!=='fishboat';
const isEnemy=(a,b)=>a!==b&&a>=0&&b>=0&&!(P[a]&&P[b]&&P[a].team!=null&&P[a].team===P[b].team)&&!(S&&S.truceT&&S.truceT[a*4+b]>S.t);
const myTeam=o=>o===0||(o>0&&P[o]&&P[0]&&P[o].team!=null&&P[o].team===P[0].team);
const peace=()=>S&&S.t<S.peace;
function rankMul(u){return u.rank===3?1.3:u.rank===2?1.2:u.rank===1?1.1:1}
const heroEra=u=>{const d=U[u.type];if(!d||!d.hero)return 0;const ph=P[u.o]?P[u.o].phase:0;return ph>=8?3:ph>=6?2:ph>=4?1:0};
function uMaxHp(u){const d=ud(u),m=P[u.o].m;let h=d.hp;if(d.hero)h*=1+.3*heroEra(u);if(d.uu&&m.eliteUU)h*=1.25;if(d.tag==='vil')h+=m.vhp;if(m.hp[d.tag])h*=1+m.hp[d.tag];return Math.round(h*rankMul(u))}
const bMaxHp=b=>Math.round(B[b.type].hp*P[b.o].m.bhp*(b.lvl&&UPG[b.type]&&UPG[b.type].hp?1+UPG[b.type].hp:1));
const cpMax=b=>Math.round(B[b.type].hp*.5);
function uAtk(u){const d=ud(u),m=P[u.o].m;let a=d.atk*(d.hero?1+.35*heroEra(u):1)+(d.tag==='vil'||d.tag==='sie'?0:m.atk[d.at])+(d.gun?m.gunAtk||0:0);if(d.uu&&m.eliteUU)a*=1.25;a*=rankMul(u);if(u.aura==='atk')a*=1.2;if(u.insp>S.t)a*=1.2;if(u.hungry>=3)a*=.85;if(blessOn(u.o))a*=1.15;if(u.ab&&u.ab.until>S.t){if(u.ab.k==='charge')a*=1.5;else if(u.ab.k==='digin')a*=1.4;else if(u.ab.k==='volley')a*=1.4}return a}
function uArm(u,k){const d=ud(u),m=P[u.o].m,i=k==='m'?0:1;let a=d.arm[i];if(d.tag==='vil')a+=m.varm[i];else if(d.tag!=='sie'&&d.tag!=='shp'&&d.tag!=='trd')a+=m.arm[i];if(d.tag==='shp')a+=m.armT.shp;a+=u.rank||0;if(u.aura==='arm')a+=2;if(u.ab&&u.ab.until>S.t){if(u.ab.k==='wall')a+=k==='m'?4:6;else if(u.ab.k==='cover'||u.ab.k==='digin')a+=k==='m'?3:6}return a}
function uRng(u){const d=ud(u),m=P[u.o].m;if(d.hero&&heroEra(u)>=3)return 7;if(!d.rng)return 0;return d.rng+(d.at==='p'&&d.tag!=='sie'?m.rng:0)+(d.tag==='arc'?m.arcRng:0)+(d.gun?m.gunRng||0:0)+(u.ab&&u.ab.k==='brace'&&u.ab.until>S.t?3:0)}
function uSpd(u){const d=ud(u),m=P[u.o].m;let s=d.spd;if(d.amph&&swims(u))s*=.6;if(P[u.o].dry&&isMotor(u.type))s*=.75;if(S&&S.wx&&S.wx.k!=='clear'){if(d.tag==='shp'){if(S.wx.k==='storm')s*=.7}else s*=.9}if(u.flee>S.t)s*=1.1;if(d.tag==='vil')s*=1+m.vspd;if(m.spd[d.tag])s*=1+m.spd[d.tag];if(u.aura==='spd')s*=1.15;if(u.ab&&u.ab.until>S.t){if(u.ab.k==='charge')s*=1.6;else if(u.ab.k==='wall'||u.ab.k==='cover')s*=.5;else if(u.ab.k==='brace'||u.ab.k==='digin')s=0}if(u.slow>S.t)s*=.55;return s}
function uRate(u){const d=ud(u);return d.rate*(d.tag==='inf'?P[u.o].m.infRate:1)*(d.gun===1?P[u.o].m.gunRate||1:1)}
function gRate(u,k){const p=P[u.o],m=p.m;let r=RATE[k]*(1+(m.rate[k]||0))*seasonRate(k)*festMul(u.o);const d=ud(u);
 if(d.tag==='vil'){}else if(d.cit){r*=(k==='berry'||k==='farm'?.5:.75)*(1+m.citGather)}else if(d.hunter&&k==='hunt')r*=1.6;else if(d.tag==='shp')r*=1;else r*=.5;
 if(u.aura==='gat')r*=1.15;return r*(p.ai?p.ai.bonus:1)}
const canGather=(u,k)=>{const d=ud(u);if(d.tag==='vil')return k!=='fish';if(d.tag==='shp')return u.type==='fishboat'&&k==='fish';if(d.cit)return k!=='fish';if(d.hunter)return k==='hunt';return false};
const canBuild=u=>{const d=ud(u);return d.tag==='vil'||!!d.cit};
function costStr(c){const m={food:'cf',wood:'cw',gold:'cg',stone:'cs2',iron:'ci',horse:'ch'};return Object.keys(c).map(k=>`<i class="${m[k]}"></i>${c[k]}`).join('')}
function need(p,c){const out=[];for(const r in c){const d=c[r]-(p.res[r]||0);if(d>0)out.push(Math.ceil(d)+' more '+r)}return out.join(' and ')}
const land=i=>ter[i]!==1&&ter[i]!==4;
/* your gates open for you and for your team-mates */
const gateFriend=(g,o)=>g.o===o||(o>=0&&P[o]&&P[g.o]&&P[o].team!=null&&P[o].team===P[g.o].team);
const pass=(i,o,nav)=>{if(nav===3)return true;if(nav===5){/* a bulldozer drives through trees */if(ter[i]===0&&block[i]&&!occ[i]&&resT[i]===1)return true;nav=0}if(nav===4){if(ter[i]===4)return false;if(ter[i]===1||ter[i]===2)return block[i]===0;nav=0}if(nav===2){if(ter[i]===4||(ter[i]===1&&!(S&&S.frozen&&iceM&&iceM[i]))||(ter[i]===2&&S&&S.flood>S.t&&!(brM&&brM[i]===1)&&!(S.frozen&&iceM&&iceM[i])))return false;const b=block[i];if(b===0)return true;if(overM&&overM[i]&&!isEnemy(o,overM[i]-1))return true;const g=ents.get(occ[i]);if(g&&B[g.type].wall&&!B[g.type].gate&&g.type!=='wire'&&isEnemy(o,g.o))return true;if(b===3)return !!g&&gateFriend(g,o)&&!g.locked;return false}
 if(nav){if(!(ter[i]===1||ter[i]===2)||(S&&S.frozen&&iceM&&iceM[i]))return false;if(block[i]===0)return true;/* a water gate lets its own side's ships through */if(block[i]===3){const g=ents.get(occ[i]);return !!g&&g.built>=1&&gateFriend(g,o)&&!g.locked}return false}if((ter[i]===1&&!(S&&S.frozen&&iceM&&iceM[i]))||ter[i]===4||(ter[i]===2&&S&&S.flood>S.t&&!(brM&&brM[i]===1)&&!(S.frozen&&iceM&&iceM[i])))return false;const b=block[i];if(b===0)return true;if(overM&&overM[i]&&!isEnemy(o,overM[i]-1))return true;if(b===3){const g=ents.get(occ[i]);return !!g&&gateFriend(g,o)&&!g.locked}return false};
const passXY=(x,y,o,nav)=>x>=0&&y>=0&&x<W&&y<H&&pass(y*W+x,o,nav);

/* ---------- entities ---------- */
function mkUnit(type,o,x,y){const d=U[type];const u={id:S.nid++,k:'u',type,o,x,y,hp:1,path:null,task:null,carry:0,ct:null,cd:0,face:1,an:0,gar:0,th:Math.random(),rp:0,r:RAD[d.tag]||.3,swing:0,work:0,xp:0,rank:0,stance:d.tag==='sie'||d.tag==='mon'||d.tag==='trd'?'def':'agg',nav:d.nav?1:0,air:d.air?1:0,aura:null};
 u.hp=uMaxHp(u);units.push(u);ents.set(u.id,u);P[o].pop++;if(d.hero)P[o].hero=u.id;return u}
function mkAnimal(type,x,y,o=-1){const a={id:S.nid++,k:'a',type,o,x,y,hp:type==='bandit'?60:type==='wolf'?45:type==='boar'?60:type==='deer'?20:12,food:type==='wolf'||type==='bandit'?0:type==='boar'?300:type==='deer'?150:100,carc:false,face:1,an:0,path:null,cd:0,th:Math.random()*3,r:.32,fl:0,hx:x,hy:y};animals.push(a);ents.set(a.id,a);return a}
let roadM=null,roadDirty=true,brM=null;function roadSync(){roadDirty=false;bridgeSync();if(!roadM||roadM.length!==N)roadM=new Uint8Array(N);else roadM.fill(0);for(const b of blds)if(B[b.type].road&&b.built>=1)roadM[b.y*W+b.x]=b.type==='rail'?2:1}
/* sea walls: stone walls and gates may stand in water, up to 8 tiles out from dry land; they cost double there and builders work on them from the shore */
const seaTowerT=t=>t==='tower'||t==='btower'||t==='bunker';const seaWallT=t=>t==='wall'||t==='gate'||t==='gatev'||seaTowerT(t);
/* a tower in the water must stand beside a wall, gate or another tower */
function seaTowerOk(x,y,o){for(let k=0;k<8;k++){const xx=x+DX[k],yy=y+DY[k];if(xx<0||yy<0||xx>=W||yy>=H)continue;const b=ents.get(occ[yy*W+xx]);if(b&&b.k==='b'&&!isEnemy(o,b.o)&&(B[b.type].wall||seaTowerT(b.type)))return true}return false}
function seaOk(x,y){for(let r=1;r<=8;r++)for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){if(Math.max(Math.abs(xx-x),Math.abs(yy-y))!==r||xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(ter[j]!==1&&ter[j]!==4)return true}return false}
const seaB=b=>{for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)if(ter[y*W+x]===1)return true;return false};
function seaCost(type,x,y){const d=B[type];if(!seaWallT(type))return d.cost;for(let yy=y;yy<y+d.h;yy++)for(let xx=x;xx<x+d.w;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1){const o={};for(const r in d.cost)o[r]=d.cost[r]*2;return o}return d.cost}
function seaStand(b,u){const cx=b.x+b.w/2,cy=b.y+b.h/2,ul=typeof landAt==='function'?landAt(u.x,u.y):0;let best=null,bd=1e9;for(let y=Math.max(1,b.y-11);y<=Math.min(H-2,b.y+b.h+10);y++)for(let x=Math.max(1,b.x-11);x<=Math.min(W-2,b.x+b.w+10);x++){if(!passXY(x,y,u.o,0))continue;if(ul&&landAt(x+.5,y+.5)!==ul)continue;const d=Math.hypot(x+.5-cx,y+.5-cy);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}return best}
function stampB(b,on){const d=B[b.type];if(d.road)roadDirty=true;for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){const i=y*W+x;occ[i]=on?b.id:0;if(!d.flat)block[i]=on?(d.gate?3:2):0}}
function mkBld(type,o,x,y,done){const d=B[type];const b={id:S.nid++,k:'b',type,o,x,y,w:d.w,h:d.h,hp:1,built:done?1:0,queue:[],rally:null,gar:[],cd:Math.random(),started:0,dmgT:0,cp:0,slots:[],wonderT:0};
 blds.push(b);ents.set(b.id,b);stampB(b,true);b.cp=cpMax(b);if(done){b.hp=bMaxHp(b);onBuilt(b,true)}terrDirty=true;return b}
function calcPop(p){let c=0;for(const b of blds)if(b.o===p.i&&b.built>=1&&B[b.type].pop)c+=B[b.type].pop+(b.lvl&&UPG[b.type]&&UPG[b.type].pop||0);p.popCap=Math.min(S.popMax,c);p.pop=units.filter(u=>u.o===p.i).length}
function onBuilt(b,silent){b.built=1;if(b.o===0&&!silent&&['castle','wonder','temple','market','dock'].includes(b.type)&&S&&S.t>5&&!(P[0].st['b_'+b.type]))chron(`The first ${B[b.type].n.toLowerCase()} of our realm was raised ${where(b.x+b.w/2,b.y+b.h/2)}.`);if(b.o===0&&S&&P[0])P[0].st['b_'+b.type]=1;if(B[b.type].road)roadDirty=true;if(B[b.type].wall)P[b.o].st.walls=(P[b.o].st.walls||0)+1;b.hp=Math.max(b.hp,1);calcPop(P[b.o]);terrDirty=true;if(!silent&&b.o===0&&!B[b.type].wall)sfx('built');
 if(b.type==='wonder'){b.wonderT=S.t;if(!silent)toast(P[b.o].phase>=8?(b.o===0?'Your':'The '+P[b.o].civN+'’s')+' rocket is on the pad!'+(S.wonderWin?(b.o===0?' Defend it for 10 minutes until launch to win.':' Destroy it within 10 minutes or they win the space race.'):''):(b.o===0?'Your':P[b.o].civN+'’s')+' Wonder is complete!'+(S.wonderWin?' Hold it for 10 minutes to win.':''),b.o===0?'good':'bad')}
 }
function evict(b){if(B[b.type].flat)return;for(const u of units){if(u.gar||u.nav)continue;if(u.x>b.x-.1&&u.x<b.x+b.w+.1&&u.y>b.y-.1&&u.y<b.y+b.h+.1){const p=freeAround(b,u.x,u.y,false);u.x=p.x;u.y=p.y;u.path=null}}}
function freeAround(b,px,py,nav){let best=null,bd=1e9;for(let r=0;r<7&&!best;r++){for(let y=b.y-1-r;y<=b.y+b.h+r;y++)for(let x=b.x-1-r;x<=b.x+b.w+r;x++){if(x>b.x-1-r&&x<b.x+b.w+r&&y>b.y-1-r&&y<b.y+b.h+r)continue;if(!passXY(x,y,b.o,nav))continue;const d=Math.hypot(x+.5-(px??b.x+b.w/2),y+.5-(py??b.y+b.h+1));if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}}
 return best?{x:best.x+(Math.random()-.5)*.3,y:best.y+(Math.random()-.5)*.3}:{x:b.x+b.w/2,y:b.y+b.h+.5}}
function gainXp(u,v){if(!u||u.k!=='u'||!isMil(u)||ud(u).hero)return;u.xp+=v;const r=u.xp>=RANKXP[3]?3:u.xp>=RANKXP[2]?2:u.xp>=RANKXP[1]?1:0;if(r>(u.rank||0)){const f=u.hp/uMaxHp(u);u.rank=r;u.hp=f*uMaxHp(u);promote(u,r);if(u.o===0)fx.push({k:'promo',x:u.x,y:u.y,t:0,life:1.2})}}
function hit(t,d,ao,aid){if(t.dead)return;d=v120Hit(t,d,ao,aid);if(ao>=0)noteHit(t);if(t.k==='a')return hitAnimal(t,d,aid);noteP0Hit(t,ao);if(t.k==='b'&&t.type==='wire'){const a0=aid&&ents.get(aid);if(a0&&a0.k==='u'&&(isMotor(a0.type)||U[a0.type].eng))d*=8}t.hp-=d;t.dmgT=S.t;const a=aid&&ents.get(aid);if(a)gainXp(a,d*.3);
 if(t.o===0&&ao!==0&&ao>=0)alertAttack(t);
 if(t.k==='u'&&t.hp>0&&a&&a.k==='u'&&canFight(t)&&ud(t).tag!=='sie'&&t.stance!=='pas'&&(!t.task||t.task.auto)&&!(a.nav&&!uRng(t))&&!(a.noR&&a.noR[t.o]>S.t&&!(t.task&&t.task.id===aid))&&canHitTarget(t,a)&&!(t.task&&t.task.k==='atk'&&t.task.id===aid))t.task={k:'atk',id:aid,auto:1,resume:t.task&&t.task.resume};
 if(t.hp<=0){if(a){gainXp(a,12);noteKill(a)}kill(t,ao)}}
function kill(e,by,silent){if(e.dead)return;e.dead=true;ents.delete(e.id);v120Kill(e,by,silent);if(e.k==='b'&&e.br)bridgeGone(e);if(e.k==='u'&&e.type==='train'&&!silent&&by!=null&&by>=0)trainLoot(e,by);if(!silent)noteAIKill(e,by);if(e.k==='u'){const cap=!silent&&tryCapture(e,by);if(e.vn&&!cap)vetDeath(e);noteDeath(e);noteFallen(e)}
 if(e.k==='u'){units.splice(units.indexOf(e),1);P[e.o].pop--;P[e.o].st.lost++;if(by!=null&&by>=0&&P[by])P[by].st.kills++;if(P[e.o].hero===e.id)P[e.o].hero=0;
  if(e.gar){const b=ents.get(e.gar);if(b)b.gar=b.gar.filter(i=>i!==e.id)}
  if(e.cargo)for(const id of e.cargo){const c=ents.get(id);if(c){c.gar=0;kill(c,by,true)}}if(e.k==='u'&&(e.air||(ud(e).tag==='sie'&&ud(e).ph>=7))){fx.push({k:'boom',x:e.x,y:e.y,t:0,life:.8,s:1.3,air:e.air?1:0});sfx('boom',e.x,e.y)}fx.push({k:e.nav&&!e.air?'sink':'die',x:e.x,y:e.y,t:0,life:e.nav&&!e.air?2:1.2,c:PCOL[e.o]});if(!silent)sfx('die',e.x,e.y)}
 else if(e.k==='b'){blds.splice(blds.indexOf(e),1);stampB(e,false);ejectAll(e);
  if(!B[e.type].flat){if(!silent){sfx('crash',e.x+e.w/2,e.y+e.h/2);impact(e.x+e.w/2,e.y+e.h/2,B[e.type].wall?4:7,B[e.type].wall?8:18,debCol(e),e.o===0?45:0);if(e.o===0&&['tc','castle','wonder','market','temple'].includes(e.type))chron(`Our ${B[e.type].n.toLowerCase()} ${where(e.x+e.w/2,e.y+e.h/2)} was destroyed${by!=null&&P[by]?' by the '+P[by].civN:''}.`);else if(e.o!==0&&by===0&&['tc','castle','wonder'].includes(e.type))chron(`Our army destroyed the ${P[e.o].civN} ${B[e.type].n.toLowerCase()} ${where(e.x+e.w/2,e.y+e.h/2)}.`)}rubble.push({x:e.x,y:e.y,w:e.w,h:e.h,t:0});fx.push({k:'dust',x:e.x+e.w/2,y:e.y+e.h/2,t:0,life:1.4,s:e.w})}
  if(by!=null&&by>=0&&P[by]&&by!==e.o)P[by].st.razed++;if(!silent&&by!==e.o)P[e.o].st.blost=(P[e.o].st.blost||0)+1;
  if(e.o===0&&!silent&&by!==0)toast(B[e.type].n+' destroyed','bad');calcPop(P[e.o]);terrDirty=true}
 const k=sel.indexOf(e.id);if(k>=0){sel.splice(k,1);panelDirty=true}}
function ejectAll(b){for(const id of b.gar){const u=ents.get(id);if(u){u.gar=0;const p=freeAround(b,null,null,u.nav);u.x=p.x;u.y=p.y;u.path=null}}b.gar=[]}
function dmgTo(atk,at,bon,t){
 if(t.k==='b'){let d=at==='m'?Math.max(1,atk*.5):atk*.12;if(bon&&bon.bld)d+=bon.bld;return d}
 if(t.k==='a')return atk;
 let d=Math.max(1,atk-uArm(t,at));if(bon){const tg=ud(t).tag;if(bon[tg])d+=bon[tg];if(bon.inf&&tg==='her'&&0)d+=bon.inf}return d}
const BOOM={atrain:.8,railgun:2.1,fieldgun:.7,artillery:.9,howitzer:1.3,spg:1.35,rocket:1.6,bomber:1.8,tank:.8,mtank:.9,mbt:1.05,bazooka:.8,ifv:.5,heli:.7,jet:.75,fighter:.4,destroyer:1.2,dreadnought:1.35,ironclad:.8,carrier:.4,submarine:1,bombard:.6,armcar:.35};
function shoot(x,y,t,d,o,aid,kind,splash){{const s0=aid&&ents.get(aid),ty=s0&&s0.k==='u'?s0.type:'',mod=s0&&(s0.k==='u'?U[ty].ph>=7:P[s0.o]&&P[s0.o].phase>=7);sfx(kind==='rock'?'sling':kind==='shot'?(ty==='mgun'||ty==='gatling'||ty==='smg'||ty==='armcar'||ty==='fighter'||ty==='biplane'||(s0&&s0.k==='b'&&mod)?'mg':'gun'):kind==='ball'?(ty==='bazooka'||ty==='rocket'||ty==='heli'||ty==='bomber'||(s0&&s0.type==='sam')?'rocket':mod?'shell':'cannon'):'bow',x,y)}if(kind==='shot'||kind==='ball')fx.push({k:'smoke',x,y:y+.3,t:0,life:kind==='ball'?1.6:1,s:kind==='ball'?1:.45});const c=ec(t);const dist=Math.hypot(c.x-x,c.y-y);const sh=aid&&ents.get(aid);if(kind==='shot'||kind==='ball')fireStamp(sh,c.x,c.y);const shell=kind==='ball'&&sh&&(sh.k==='u'?U[sh.type].ph>=7:P[sh.o]&&P[sh.o].phase>=7)?1:0;projs.push({shell,boom:sh&&sh.k==='u'?BOOM[sh.type]||0:sh&&sh.k==='b'&&(sh.type==='sam'||sh.type==='bunker')?.6:0,x0:x,y0:y,tid:t.id,tx:c.x,ty:c.y,d,o,aid,kind,t:0,dur:Math.max(.12,dist/(kind==='rock'?7:kind==='shot'?30:kind==='ball'?(shell?24:16):12)),splash})}

/* ---------- pathfinding (land and water) ---------- */
let stampN=1;const hp_=[],hf_=[];
function hpush(i,f){hp_.push(i);hf_.push(f);let k=hp_.length-1;while(k>0){const p=(k-1)>>1;if(hf_[p]<=hf_[k])break;let t=hp_[p];hp_[p]=hp_[k];hp_[k]=t;t=hf_[p];hf_[p]=hf_[k];hf_[k]=t;k=p}}
function hpop(){const top=hp_[0];const li=hp_.pop(),lf=hf_.pop();if(hp_.length){hp_[0]=li;hf_[0]=lf;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<hp_.length&&hf_[l]<hf_[m])m=l;if(r<hp_.length&&hf_[r]<hf_[m])m=r;if(m===k)break;let t=hp_[m];hp_[m]=hp_[k];hp_[k]=t;t=hf_[m];hf_[m]=hf_[k];hf_[k]=t;k=m}}return top}
let pathBudget=0;const PB_MAX=14000;function pathBusy(u){if(pathBudget>PB_MAX){u.rp=.05+Math.random()*.15;return true}return false}
function findPath(o,nav,sx,sy,gx0,gy0,gx1,gy1,adj){
 stampN++;hp_.length=0;hf_.length=0;sx=clamp(sx|0,0,W-1);sy=clamp(sy|0,0,H-1);const s=sy*W+sx;
 const hh=(x,y)=>{const dx=Math.max(gx0-x,0,x-gx1),dy=Math.max(gy0-y,0,y-gy1);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 gS[s]=0;seen[s]=stampN;par[s]=-1;hpush(s,hh(sx,sy)*1.05);let best=s,bestH=hh(sx,sy),found=-1,it=0;const cap=Math.min(N,26000,1500+hh(sx,sy)*140);
 while(hp_.length&&it++<cap){const c=hpop();if(closed[c]===stampN)continue;closed[c]=stampN;const cx=c%W,cy=(c/W)|0;
  const inG=adj?(cx>=gx0-1&&cx<=gx1+1&&cy>=gy0-1&&cy<=gy1+1):(cx>=gx0&&cx<=gx1&&cy>=gy0&&cy<=gy1);
  if(inG&&(pass(c,o,nav)||(c===s&&adj))){found=c;break}
  const h0=hh(cx,cy);if(h0<bestH){bestH=h0;best=c}
  for(let k=0;k<8;k++){const dx=DX[k],dy=DY[k],nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const ni=ny*W+nx;if(closed[ni]===stampN||!pass(ni,o,nav))continue;
   if(dx&&dy&&(!pass(cy*W+nx,o,nav)||!pass(ny*W+cx,o,nav)))continue;
   const g=gS[c]+(dx&&dy?1.414:1)*(!nav&&roadM&&roadM[ni]?(roadM[ni]===2?.5:.7):1)+(nav===2&&block[ni]?6:overM&&overM[ni]?2:0);if(seen[ni]!==stampN||g<gS[ni]){seen[ni]=stampN;gS[ni]=g;par[ni]=c;hpush(ni,g+hh(nx,ny)*1.05)}}}
 pathBudget+=it;
 const end=found>=0?found:best;const pts=[];let c=end;while(c!==-1&&c!==s){pts.push({x:c%W+.5,y:((c/W)|0)+.5});c=par[c]}pts.reverse();
 return{pts,partial:found<0}}
function losOk(o,nav,x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/.25);const q=nav?.4:.28;for(let k=1;k<n;k++){const t=k/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;
 if(!passXY(Math.floor(x+q),Math.floor(y+q),o,nav)||!passXY(Math.floor(x-q),Math.floor(y+q),o,nav)||!passXY(Math.floor(x+q),Math.floor(y-q),o,nav)||!passXY(Math.floor(x-q),Math.floor(y-q),o,nav))return false}return true}
function smooth(o,nav,x,y,pts){if(pts.length<2)return pts;const out=[];let cx=x,cy=y,i=0;while(i<pts.length){let j=Math.min(pts.length-1,i+14);for(;j>i;j--)if(losOk(o,nav,cx,cy,pts[j].x,pts[j].y))break;out.push(pts[j]);cx=pts[j].x;cy=pts[j].y;i=j+1}return out}
function pathRect(u,x0,y0,x1,y1,adj){const nv=mvNav(u);const r=findPath(u.o,nv,u.x,u.y,x0,y0,x1,y1,adj);u.path=smooth(u.o,nv,u.x,u.y,r.pts);u.partial=r.partial;
 if(!u.path.length&&!r.partial){const cx=Math.floor(u.x)+.5,cy=Math.floor(u.y)+.5;if(Math.hypot(cx-u.x,cy-u.y)>.05)u.path=[{x:cx,y:cy}]}}
function goPoint(u,x,y){const tx=clamp(x|0,0,W-1),ty=clamp(y|0,0,H-1);if(passXY(tx,ty,u.o,mvNav(u))){pathRect(u,tx,ty,tx,ty,false);if(!u.partial){if(u.path.length)u.path[u.path.length-1]={x,y};else u.path=[{x,y}]}}else pathRect(u,tx,ty,tx,ty,true)}
function pathToEnt(u,e){if(e.k!=='b'){const tx=e.x|0,ty=e.y|0;pathRect(u,tx,ty,tx,ty,true);if(!u.partial)u.path.push({x:e.x,y:e.y})}else pathRect(u,e.x,e.y,e.x+e.w-1,e.y+e.h-1,true)}
/* turn a unit toward a point as it appears on screen (the map is drawn as a diamond, so 'left' is x-y, not x); _wb = the point is behind the unit, up the screen */
function faceTo(u,x,y){const sx=(x-y)-(u.x-u.y),sy=(x+y)-(u.x+u.y);if(Math.abs(sx)>.06)u.face=sx<0?-1:1;u._wb=sy<-.3&&Math.abs(sx)<-sy*1.3}
function step(u,dt){if(!u.path||!u.path.length)return true;const p=u.path[0];const _gs=u.task&&u.task.gs;const dx=p.x-u.x,dy=p.y-u.y,d=Math.hypot(dx,dy),s=(_gs?Math.min(uSpd(u),_gs):uSpd(u))*(!u.nav&&roadM&&roadM[(u.y|0)*W+(u.x|0)]?(roadM[(u.y|0)*W+(u.x|0)]===2?1.9:1.35):1)*(!u.nav&&block[(u.y|0)*W+(u.x|0)]?.4:1)*dt;
 if(Math.abs(dx)>.04)u.face=dx<0?-1:1;u.an+=dt*uSpd(u)*5;u.mv=1;
 if(d<=s){u.x=p.x;u.y=p.y;u.path.shift();return !u.path.length}
 const nx=u.x+dx/d*s,ny=u.y+dy/d*s;
 if(!passXY(Math.floor(nx),Math.floor(ny),u.o,mvNav(u))&&passXY(Math.floor(u.x),Math.floor(u.y),u.o,mvNav(u))){u.path=null;return false}
 u.x=nx;u.y=ny;return false}

/* ---------- strategic resources: iron and horses ---------- */
// horse herds were removed from the maps (v76): cavalry always pays the gold equivalent (5 gold per horse)
const STRAT=['iron','oil'],STRATG={iron:4,horse:5,oil:5};
/* oil (Great War on): refineries pump it; engines are built with it and burn a little on the move. Without oil a
   vehicle costs gold instead (5 per barrel) and a dry army crawls at three-quarter speed. */
const NOMOTOR={mgun:1,howitzer:1,aagun:1,gatling:1,artillery:1,fieldgun:1};
function isMotor(key){const d=U[key];return !!d&&d.ph>=7&&!NOMOTOR[key]&&(!!d.air||d.tag==='sie'||key==='armcar'||(d.tag==='shp'&&key!=='fishboat'&&key!=='merchant'&&key!=='cog'))}
function oilCap(p){return 300+200*(p._refN||0)}
function oilTick(dt){for(const p of P){if(p.alive===false||p.phase<7)continue;if(p.res.oil==null)p.res.oil=0;let n=0,mv=0;for(const u of units)if(u.o===p.i&&isMotor(u.type)){n++;if(u.mv)mv++}
  p._refN=blds.filter(b=>b.o===p.i&&(b.type==='refinery'||b.type==='oilrig')&&b.built>=1).length;p.res.oil=Math.max(0,Math.min(Math.max(p.res.oil,oilCap(p)),p.res.oil+(p._refN*.9-mv*.05)*dt));
  const dry=p.res.oil<=0&&n>0;if(dry&&!p.dry&&p.i===0&&S.t>5)toast(p._refN?'Out of oil! Your vehicles are slowing down. Build more refineries.':'No oil! Build an Oil Refinery to fuel your vehicles.','bad');p.dry=dry}}

function stratReq(kind,key){if(kind==='u'){const d=U[key];if(!d||d.hero)return null;const o={};if(isMotor(key)){o.oil=d.air?40:d.tag==='shp'?60:30;return o}if(d.ph>=6)return null;if(d.tag==='cav')o.horse=(d.cost.gold||0)>=60?20:10;
  if((d.tag==='inf'||d.tag==='cav')&&d.arm&&d.arm[0]>=2)o.iron=d.tag==='cav'?10:15;if(key==='ram'||key==='treb')o.iron=20;return Object.keys(o).length?o:null}
 if(kind==='t'){const t=TECH[key];if(!t||t.up||t.upg)return null;if(t.ic==='shield')return {iron:(t.ph||1)*25};if(/barding|paladin|cavalier|lightcav/.test(key))return {horse:30};return null}return null}
function stratCost(p,o,kind,key){const req=stratReq(kind,key);if(!req)return o;for(const r in req){const n=req[r];if(r!=='horse'&&(p.res[r]||0)>=n)o[r]=n;else o.gold=(o.gold||0)+n*STRATG[r]}return o}
function stratInit(p){for(const r of STRAT)if(p.res[r]==null)p.res[r]=0}
/* AI: send a few villagers to iron and horses */
function stratAITick(){for(const p of P){stratInit(p);if(!p.ai||p.alive===false||p.phase<1)continue;const home=blds.find(b=>b.o===p.i&&b.type==='tc');if(!home)continue;
 for(const [r,rt,want] of [['iron',6,2]]){if(p.res[r]>150)continue;const on=units.filter(u=>u.o===p.i&&u.task&&u.task.k==='gather'&&u.task.rt===r).length;if(on>=want)continue;
  const v=units.find(u=>u.o===p.i&&ud(u).tag==='vil'&&u.task&&u.task.k==='gather'&&u.task.rt!=='iron'&&u.task.rt!=='horse');if(!v)continue;const i=nearestResFor(v,rt,28,home.x+2,home.y+2);if(i<0)continue;
  v.task={k:'gather',rt:r,tx:i%W,ty:(i/W)|0};v.path=null}}}
/* resource art */
function makeStratSprites(mk,rock){resV[6]=[];resV[7]=[];for(let v=0;v<3;v++){resV[6].push(mk(34,30,g=>{rock(g,'#4d4a48','#9a9590',4);g.fillStyle='#b8552a';for(let k=0;k<6;k++){const x=8+((v*7+k*11)%18),y=10+((v*5+k*7)%12);g.fillRect(x,y,2.4,1.6)}},'#1a1614'));
 resV[7].push(mk(34,30,g=>{g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(17,25,14,4.5,0,0,7);g.fill();g.fillStyle='#7aa04a';g.beginPath();g.ellipse(17,24,14,5,0,0,7);g.fill();
  const hs=[[10,20,v%2?'#6a4428':'#d8d0c0',1],[22,22,'#4a3020',-1],[17,16,v===2?'#9a6a3a':'#2a2220',1]];for(const [x,y,c,f] of hs){g.save();g.translate(x,y);g.scale(f*.55,.55);g.fillStyle=c;g.beginPath();g.ellipse(0,-8,7,3.6,0,0,7);g.fill();g.beginPath();g.moveTo(5,-10);g.lineTo(10,-16);g.lineTo(12,-14);g.lineTo(8,-8);g.fill();g.fillRect(-6,-6,1.6,7);g.fillRect(-3,-6,1.6,7);g.fillRect(3,-6,1.6,7);g.fillRect(5.4,-6,1.6,7);g.fillStyle='#1a1410';g.beginPath();g.moveTo(-7,-9);g.quadraticCurveTo(-11,-6,-9,-1);g.lineTo(-7.5,-7);g.fill();g.restore()}},'#1e2a10'))}}
function stratIcon(r){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.scale(2,2);
 if(r==='oil'){g.fillStyle='#55606c';g.beginPath();g.moveTo(5,5);g.lineTo(19,5);g.lineTo(19,20);g.quadraticCurveTo(12,23,5,20);g.closePath();g.fill();g.fillStyle='#7d8a98';g.beginPath();g.ellipse(12,5,7,2.2,0,0,7);g.fill();g.fillStyle='#8f9cab';g.fillRect(5,9.4,14,1.5);g.fillRect(5,15.6,14,1.5);g.fillStyle='#1a1614';g.beginPath();g.ellipse(12,5,3,.9,0,0,7);g.fill();g.fillStyle='#f0c050';g.beginPath();g.moveTo(12,10.6);g.quadraticCurveTo(15.6,15,12,17);g.quadraticCurveTo(8.4,15,12,10.6);g.fill()}
 else if(r==='iron'){g.fillStyle='#5a5652';g.beginPath();g.moveTo(3,18);g.lineTo(6,8);g.lineTo(13,4);g.lineTo(20,9);g.lineTo(21,18);g.closePath();g.fill();g.fillStyle='#8a8580';g.beginPath();g.moveTo(6,8);g.lineTo(13,4);g.lineTo(14,11);g.lineTo(8,13);g.fill();g.fillStyle='#c0602a';g.fillRect(9,10,3,2);g.fillRect(15,13,3,2);g.fillRect(6,15,2,2)}
 else{g.fillStyle='#7a4a28';g.beginPath();g.ellipse(11,13,7,4,0,0,7);g.fill();g.beginPath();g.moveTo(16,11);g.lineTo(20,4);g.lineTo(22,6);g.lineTo(19,13);g.fill();g.fillRect(5,15,2,6);g.fillRect(8,15,2,6);g.fillRect(13,15,2,6);g.fillRect(16,15,2,6);g.fillStyle='#2a1a10';g.beginPath();g.moveTo(4,11);g.quadraticCurveTo(0,14,2,19);g.lineTo(5,13);g.fill()}
 return c.toDataURL()}
// a unit that has stayed within half a tile of one spot for `lim` seconds while not working or swinging is stuck
// tiles this unit found it can't reach: skipped for 90 s so it (and the AI) stop sending it back there
function noReach(u,i){u._nr=u._nr||{};u._nr[i]=S.t+90}
// a second tile of the same gold/stone/berry patch is unreachable too: give up on the whole patch for a while (it is walled or fenced off by trees)
function noReachPatch(u,i,rt){noReach(u,i);if(rt===RT.wood||u.nav)return;const st=[i],seen=new Set([i]);while(st.length&&seen.size<60){const j=st.pop(),x=j%W,y=(j/W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const k=yy*W+xx;if(seen.has(k)||resT[k]!==rt)continue;seen.add(k);st.push(k);u._nr[k]=S.t+150}}}
// nearest resource tile this unit has not found unreachable lately; searches from (x,y) if given, else from the unit
function nearestResFor(u,rt,maxR,x,y){if(x==null){x=u.x;y=u.y}const nr=u._nr;if(!nr)return nearestRes(rt,x,y,maxR,false,u.nav);const hid=[];let n=-1;
 for(let k=0;k<6;k++){n=nearestRes(rt,x,y,maxR,false,u.nav);if(n<0||!(nr[n]>S.t))break;hid.push([n,resT[n]]);resT[n]=0;n=-1}
 for(const [j,v] of hid)resT[j]=v;return n}
function stalled(u,key,dt,lim){const a=u['_sa'+key];if(!a||Math.hypot(u.x-a.x,u.y-a.y)>.5||u.work||u.swing>0||S.t-a.at>1){u['_sa'+key]={x:u.x,y:u.y,t:0,at:S.t};return false}a.at=S.t;a.t+=dt;if(a.t>lim){u['_sa'+key]=null;return true}return false}

/* ---------- resources ---------- */
function hasOpen(i,nav){const x=i%W,y=(i/W)|0;for(let k=0;k<8;k++){const nx=x+DX[k],ny=y+DY[k];if(nx>=0&&ny>=0&&nx<W&&ny<H){const j=ny*W+nx;if(block[j]===0&&(nav?(ter[j]===1||ter[j]===2)&&!iced(j):(ter[j]!==1||iced(j))&&ter[j]!==4))return true}}return false}
function nearestRes(rt,x,y,maxR,human,nav){x|=0;y|=0;let best=-1,bd=1e9;for(let r=0;r<=maxR;r++){if(best>=0&&r>bd+1.5)break;
 for(let yy=y-r;yy<=y+r;yy++){if(yy<0||yy>=H)continue;const edge=Math.abs(yy-y)===r;for(let xx=x-r;xx<=x+r;xx+=(edge?1:2*r||1)){if(xx<0||xx>=W)continue;const i=yy*W+xx;
  if(resT[i]!==rt||resA[i]<=0)continue;if(human&&!explored[i])continue;if(!hasOpen(i,nav))continue;const d=Math.hypot(xx-x,yy-y);if(d<bd){bd=d;best=i}}}}return best}
function deplete(i){resT[i]=0;resA[i]=0;if(block[i]===1)block[i]=0}
function nearestDrop(o,res,x,y,nav){let best=null,bd=1e9;for(const b of blds){if(b.o!==o||b.built<1)continue;if(nav&&b.type!=='dock')continue;const d0=B[b.type].drop;if(!d0||d0.indexOf(res)<0)continue;const d=rectDist(x,y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}return best}
function freeField(o,x,y,maxD=60){let best=null,bd=maxD;for(const b of blds){if(b.o!==o||b.type!=='field'||b.badT>S.t)continue;b.slots=b.slots.filter(id=>{const w=ents.get(id);return w&&w.task&&w.task.k==='field'&&w.task.id===b.id});if(b.slots.length>=5)continue;const d=rectDist(x,y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}return best}
function nearestHunt(u,x,y,r){let best=null,bd=r;for(const a of animals){if(a.dead||a.food<=0)continue;if(a.noR&&a.noR[u.o]>S.t)continue;if(a.o>=0&&a.o!==u.o)continue;const d=Math.hypot(a.x-x,a.y-y);if(d<bd){bd=d;best=a}}return best}
function autoGather(u,types,near){let best=-1,bd=1e9,bt=null;const c=ec(near);for(const t of types){if(t==='hunt')continue;const i=nearestRes(RT[t],c.x,c.y,10,u.o===0,false);if(i>=0){const d=Math.hypot(i%W-c.x,((i/W)|0)-c.y);if(d<bd){bd=d;best=i;bt=t}}}
 if(best<0)return false;u.task={k:'gather',rt:bt,tx:best%W,ty:(best/W)|0};return true}

/* ---------- animals ---------- */
function hitAnimal(a,d,aid){if(a.carc||a.dead)return;a.hp-=d;const at=aid&&ents.get(aid);
 if(a.type==='deer'||a.type==='sheep'){a.fl=3;if(at){const dx=a.x-at.x,dy=a.y-at.y,l=Math.hypot(dx,dy)||1;a.fx=dx/l;a.fy=dy/l}}
 if((a.type==='boar'||a.type==='wolf'||a.type==='bandit')&&at)a.tgt=at.id;
 if(a.hp<=0){a.carc=true;a.path=null;a.tgt=0}}
function updAnimal(a,dt){if(a.carc||a.dead)return;a.mv=0;if(a.cd>0)a.cd-=dt;
 const spd=a.type==='deer'?(a.fl>0?2.6:.6):a.type==='boar'?(a.tgt?1.8:.5):a.type==='wolf'?(a.tgt?2.2:.55):a.type==='bandit'?(a.tgt?1.2:.6):.5;
 if((a.type==='wolf'||a.type==='bandit')&&!a.tgt&&a.cd<=0&&!peaceWolf()){a.cd=.5;let best=null,bd=a.type==='bandit'?6:4.5;for(const u of units){if(u.gar||ud(u).tag==='shp'||ud(u).tag==='sie')continue;const dx=u.x-a.x,dy=u.y-a.y;if(dx>bd||dx<-bd||dy>bd||dy<-bd)continue;const d=Math.hypot(dx,dy)-(ud(u).tag==='vil'?1:0);if(d<bd){bd=d;best=u}}if(best)a.tgt=best.id}
 if((a.type==='boar'||a.type==='wolf'||a.type==='bandit')&&a.tgt){const t=ents.get(a.tgt);if(!t||t.dead||t.gar||Math.hypot(t.x-a.x,t.y-a.y)>9){a.tgt=0}else{const d=Math.hypot(t.x-a.x,t.y-a.y);if(d<.75){if(a.cd<=0){a.cd=a.type==='wolf'?1.2:a.type==='bandit'?1.3:1.5;hit(t,Math.max(1,(a.type==='wolf'?5:a.type==='bandit'?7:6)-uArm(t,'m')),-1,0)}a.face=t.x<a.x?-1:1;return}a.dx=(t.x-a.x)/d;a.dy=(t.y-a.y)/d}}
 else if(a.fl>0){a.fl-=dt;a.dx=a.fx||1;a.dy=a.fy||0}
 else{a.th-=dt;if(a.th<=0){a.th=2+Math.random()*4;if(Math.random()<.55){a.dx=0;a.dy=0}else{let ang=Math.random()*Math.PI*2;if(Math.hypot(a.x-a.hx,a.y-a.hy)>4)ang=Math.atan2(a.hy-a.y,a.hx-a.x);a.dx=Math.cos(ang);a.dy=Math.sin(ang)}}}
 if(!a.dx&&!a.dy)return;const nx=a.x+a.dx*spd*dt,ny=a.y+a.dy*spd*dt;
 if(passXY(Math.floor(nx),Math.floor(ny),-1,false)){a.x=nx;a.y=ny;a.mv=1;a.an+=dt*spd*5;if(Math.abs(a.dx)>.1)a.face=a.dx<0?-1:1}else{a.dx=-a.dx+(Math.random()-.5);a.dy=-a.dy+(Math.random()-.5);const l=Math.hypot(a.dx,a.dy)||1;a.dx/=l;a.dy/=l;a.fx=a.dx;a.fy=a.dy}}

/* ---------- targeting ---------- */
function canHitTarget(u,e){if(e.k==='u'&&e.air&&!e.gnd){const d=ud(u);return !!uRng(u)&&d.gun!==2&&(d.tag!=='sie'||d.gun===1)}if(e.k==='u'&&e.nav&&!uRng(u)&&!u.nav)return false;if(u.nav&&e.k==='u'&&!e.nav&&!uRng(u))return false;return true}
function nearestEnemy(u,r,withBld){if(peace())return null;let best=null,bd=r;const rr=uRng(u)+1;for(const e of units){if(!isEnemy(u.o,e.o)||e.gar)continue;if(e.type==='spy'&&!(e.exposed>S.t)&&Math.abs(e.x-u.x)+Math.abs(e.y-u.y)>2)continue;if(camoOn(e))continue;if(!canHitTarget(u,e))continue;const dx=e.x-u.x;if(dx>bd||dx<-bd)continue;const d=Math.hypot(dx,e.y-u.y);if(d<bd){if(d>rr&&e.noR&&e.noR[u.o]>S.t)continue;bd=d;best=e}}if(best)return best;
 if(!withBld)return null;for(const b of blds){if(!isEnemy(u.o,b.o)||B[b.type].flat||B[b.type].wall)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){if(d>rr&&b.noR&&b.noR[u.o]>S.t)continue;bd=d;best=b}}return best}
function nearestEnemyBld(u,r){let best=null,bd=r;for(const b of blds){if(!isEnemy(u.o,b.o)||B[b.type].flat)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}return best}
const capturer=u=>{const t=ud(u).tag;return (t==='inf'||t==='cav')&&!uRng(u)};
const capturable=b=>!B[b.type].nocap&&b.built>=1;
function convert(b,no){const old=b.o;for(const q of b.queue){}b.queue=[];ejectAll(b);b.slots=[];b.rally=null;b.o=no;b.cp=Math.round(cpMax(b)*.3);b.hp=Math.min(b.hp,bMaxHp(b));
 P[no].st.captured=(P[no].st.captured||0)+1;calcPop(P[old]);calcPop(P[no]);terrDirty=true;
 if(old===0)toast('Your '+B[b.type].n.toLowerCase()+' was captured!','bad',ec(b));else if(no===0)toast(B[b.type].n+' captured!','good');
 if(b.type==='wonder')b.wonderT=S.t;const k=sel.indexOf(b.id);if(k>=0)panelDirty=true}

/* ---------- unit behaviour ---------- */
function updUnit(u,dt){
 if(u.gar)return;if(u.cd>0)u.cd-=dt;if(u.rp>0)u.rp-=dt;if(u.swing>0)u.swing-=dt;u.mv=0;if(U[u.type].rail){trainRun(u,dt);return}
 if(u.air&&flight(u,dt))return;
 if(ud(u).regen&&u.hp<uMaxHp(u))u.hp=Math.min(uMaxHp(u),u.hp+ud(u).regen*dt);
 if(u.aura==='heal'&&u.hp<uMaxHp(u))u.hp=Math.min(uMaxHp(u),u.hp+dt);
 const t=u.task;
 if(!t){if(u.path&&u.path.length){step(u,dt);return}idleThink(u,dt);return}
 switch(t.k){
 case 'move':{if(!u.path||!u.path.length){const d=Math.hypot(t.x-u.x,t.y-u.y);if(d<.35||(t.n||0)>3||(t.grp&&d<.8&&(t.n||0)>0)){u.task=null;u.path=null;u.home={x:u.x,y:u.y};return}if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;u.rp=.4;goPoint(u,t.x,t.y);if(!u.path.length){u.task=null}return}
  if(stalled(u,'mv',dt,8)){u.path=null;if(!(P[u.o]&&P[u.o].ai))t.n=Math.max(0,(t.n||0)-1);return}step(u,dt);return}
 case 'dock':{towerDock(u,u.task,dt);break}
  case 'spy':{doSpy(u,u.task,dt);break}
  case 'patrol':{u.th-=dt;if(u.th<=0){u.th=.4;const e=nearestEnemy(u,ud(u).los+.5,true);if(e){u.task={k:'atk',id:e.id,auto:1,resume:t};u.path=null;return}}
  if(!u.path||!u.path.length){const tx=t.leg?t.bx:t.ax,ty=t.leg?t.by:t.ay;const d=Math.hypot(tx-u.x,ty-u.y);if(d<.8||(t.n||0)>3){t.leg=t.leg?0:1;t.n=0;u.rp=Math.max(u.rp,.3);return}if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;u.rp=.4;goPoint(u,tx,ty);return}step(u,dt);return}
 case 'amove':{u.th-=dt;if(u.th<=0){u.th=.4;const e=nearestEnemy(u,ud(u).los+.5,true);if(e){u.task={k:'atk',id:e.id,auto:1,resume:t};u.path=null;return}}
  if(!u.path||!u.path.length){const d=Math.hypot(t.x-u.x,t.y-u.y);if(d<.6||(t.n||0)>3){u.task=null;u.home={x:u.x,y:u.y};return}if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;u.rp=.4;goPoint(u,t.x,t.y);return}if(stalled(u,'mv',dt,8)){u.path=null;if(!(P[u.o]&&P[u.o].ai))t.n=Math.max(0,(t.n||0)-1);return}step(u,dt);return}
 case 'atk':return doAttack(u,t,dt);
 case 'gather':return doGather(u,t,dt);
 case 'hunt':return doHunt(u,t,dt);
 case 'field':return doField(u,t,dt);
 case 'build':return doBuild(u,t,dt);
 case 'heal':{const e=ents.get(t.id);if(!e||e.dead||e.gar||e.hp>=uMaxHp(e)||e.o!==u.o){u.task=null;u.path=null;return}
  const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<=4){u.path=null;u.work=1;u.an+=dt*3;faceTo(u,e.x,e.y);e.hp=Math.min(uMaxHp(e),e.hp+ud(u).heal*P[u.o].m.heal*dt);if(Math.random()<dt*2)fx.push({k:'heal',x:e.x,y:e.y,t:0,life:.8});return}
  if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.6;pathToEnt(u,e)}step(u,dt);return}
 case 'gar':{const b=ents.get(t.id);if(!b||b.dead||b.o!==u.o||b.gar.length>=(B[b.type].gar||0)||b.built<1){u.task=t.prev||null;return}
  if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<=.85){u.gar=b.id;b.gar.push(u.id);u.path=null;u.task=t.prev||null;const k=sel.indexOf(u.id);if(k>=0){sel.splice(k,1);panelDirty=true}return}
  if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;pathRect(u,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);if(u.partial&&!u.path.length){u.task=null;return}}step(u,dt);return}
 case 'trade':return doTrade(u,t,dt);
 case 'relic':return doRelic(u,t,dt);
 case 'board':return doBoard(u,t,dt);
 case 'land':return doLand(u,t,dt);
 default:u.task=null}}
function idleThink(u,dt){const d=ud(u);u.th-=dt;if(u.th>0)return;u.th=.5+Math.random()*.3;
 if(d.tag==='mon'){let best=null,bd=d.los;for(const e of units){if(e.o!==u.o||e.gar||e===u||e.hp>=uMaxHp(e)||ud(e).tag==='shp'||ud(e).tag==='sie')continue;const dd=Math.hypot(e.x-u.x,e.y-u.y);if(dd<bd){bd=dd;best=e}}if(best)u.task={k:'heal',id:best.id};return}
 if(!canFight(u)||u.stance==='pas'||!isMil(u))return;
 const r=u.stance==='hold'?uRng(u)+(uRng(u)?.5:1):d.los+.5;const e=nearestEnemy(u,r,d.tag==='sie'||(capturer(u)&&u.stance==='agg'));
 if(e){if(!u.home)u.home={x:u.x,y:u.y};u.task={k:'atk',id:e.id,auto:1}}
 else if(u.stance==='def'&&u.home&&Math.hypot(u.home.x-u.x,u.home.y-u.y)>1.5){u.task={k:'move',x:u.home.x,y:u.home.y}}}
function doAttack(u,t,dt){const e=ents.get(t.id);if(e&&e.k==='u'&&e.o!==u.o&&camoOn(e)){u.task=null;u.path=null;return}
 const done=()=>{u.path=null;u.task=null;if(t.after&&ents.has(t.after)){u.task={k:'atk',id:t.after,wave:t.wave};return}
  if(t.resume){u.task=t.resume;t.resume.n=0;return}
  if(t.auto||t.wave){const n=nearestEnemy(u,ud(u).los+2,!!t.wave||ud(u).tag==='sie');if(n){u.task={k:'atk',id:n.id,auto:1,wave:t.wave};return}}
  if(u.stance==='def'&&u.home)u.task={k:'move',x:u.home.x,y:u.home.y}};
 if(!e||e.dead||(e.k==='u'&&e.gar)||(e.k!=='a'&&!isEnemy(u.o,e.o))||(e.k==='a'&&e.carc)){return done()}
 if(peace()&&e.k!=='a'){u.task=null;u.path=null;return}
 if(!canHitTarget(u,e))return done();
 const hg=hiGround(u,e);const rng=uRng(u)+(uRng(u)>0&&hg>0?1:0),d=edist(u,e),reach=(rng>0?rng:.35)+u.r*.8;const D=ud(u);
 // out of reach and not getting any closer for a while (target behind walls, on a cliff, across water)? pick something reachable instead
 if(d>reach){if(stalled(u,'a',dt,t.auto||t.wave?6:12)){{e.noR=e.noR||{};e.noR[u.o]=S.t+45;
   if(t.wave){u._wf=(u._wf||0)+1;if(u._wf>=3){u._wf=0;u._wfN=(u._wfN||0)+1;u.noWave=S.t+90*Math.min(6,u._wfN);u.path=null;u.task=null;return}}
   if(t.auto||t.wave){const n=nearestEnemy(u,D.los+3,true);u.path=null;if(n&&n!==e&&!(n.noR&&n.noR[u.o]>S.t)){u.task={k:'atk',id:n.id,auto:1,wave:t.wave,resume:t.resume};return}u.task=t.resume||null;if(t.resume)t.resume.n=0;return}
   u.path=null;u.rp=0;t.st=(t.st||0)+1;if(t.st>=3||P[u.o].ai){u.task=null;return}}}}
 if(d<=reach){u.path=null;u._wf=0;u._wfN=0;const c=ec(e);faceTo(u,c.x,c.y);
  if(u.cd<=0){u.cd=uRate(u);u.swing=.3;
   if(e.k==='b'&&capturer(u)&&capturable(e)&&!t.dmg){const cap=Math.max(.6,2.6*rankMul(u)*(u.aura==='atk'?1.2:1)-e.gar.length*.35)*uRate(u);e.cp-=cap;e.capT=S.t;e.capBy=u.o;if(e.o===0)alertAttack(e);gainXp(u,1.5);if(e.cp<=0)convert(e,u.o);return}
   let dm=dmgTo(uAtk(u),D.at,D.bon,e)*(hg>0?1.25:hg<0?.85:1);if(rng>0&&wxWet())dm*=.85;if(!(rng>0)&&e.k==='u'){if(D.tag==='cav'&&(u.chg||0)>3){dm*=1.8;fx.push({k:'dust',x:e.x,y:e.y,t:0,life:.6,s:.6});if(u.o===0)sfx('thud',e.x,e.y)}else if(e.task&&e.task.k==='atk'&&e.task.id!==u.id)dm*=1.2;else if(e.flee>S.t||(e.task&&e.task.k==='move'))dm*=1.25}u.chg=0;
   if(rng>0){if(u.type==='sniper')u.exposed=S.t+1.2;else if(u.type==='submarine')u.exposed=S.t+2.2;else if(u.type==='mgun'&&e.k==='u'&&!e.air)e.slow=S.t+2.5;const k=D.multi||1;for(let i=0;i<k;i++)shoot(u.x,u.y-.35,e,dm,u.o,u.id,D.gun||(D.hero&&heroEra(u)>=3)?(D.gun===2?'ball':'shot'):u.type==='treb'||u.type==='mangonel'?'rock':u.type==='jinete'?'jav':'arrow',abOn(u,'volley')?Math.max(D.splash||0,.9):D.splash)}else{hit(e,dm,u.o,u.id);sfx(e.k==='b'?'thud':'clang',u.x,u.y);if(ud(u).demo){demoBlast(u,e);return}}}return}
 if(u.stance==='hold'){if(t.auto){u.task=null}return}
 const leash=u.stance==='def'&&u.home?Math.hypot(u.x-u.home.x,u.y-u.home.y)>7:false;
 if((t.auto&&!t.def&&d>D.los+6)||leash)return done();
 t.rt=(t.rt||0)-dt;
 if(!u.path||!u.path.length||(t.rt<=0&&e.k!=='b')){if(u.rp<=0&&!pathBusy(u)){pathToEnt(u,e);u.rp=.5+Math.random()*.5;t.rt=1.2+Math.random()*.4+Math.min(4,d*.06);
   if(u.partial&&u.path.length<2){if(u.nav&&!u.air&&P[u.o]&&P[u.o].ai&&!(e.k==='b'&&B[e.type].wall)){/* a computer warship shut out by a wall or gate in the water batters it down */let sw=null,sd=9;for(const b of blds){if(!isEnemy(u.o,b.o)||!B[b.type].wall||!seaB(b))continue;const q=rectDist(u.x,u.y,b.x,b.y,b.w,b.h)+(B[b.type].gate?-2:0);if(q<sd){sd=q;sw=b}}if(sw){u.task={k:'atk',id:sw.id,after:t.id,wave:t.wave,dmg:1};u.path=null;return}}const w=nearestEnemyBld(u,2.6);if(w&&w!==e&&!u.nav){u.task={k:'atk',id:w.id,after:t.id,wave:t.wave,dmg:1};return}
    if(!u.path.length){t.stuck=(t.stuck||0)+1;if(t.stuck>4){e.noR=e.noR||{};e.noR[u.o]=S.t+45;if(t.wave){u._wf=(u._wf||0)+1;if(u._wf>=3){u._wf=0;u._wfN=(u._wfN||0)+1;u.noWave=S.t+90*Math.min(6,u._wfN)}}u.task=t.resume||null;return}}else u._wf=0}}}
 step(u,dt)}
function doGather(u,t,dt){if(t.ph==='ret')return doReturn(u,t,dt);
 const rt=RT[t.rt];let i=t.ty*W+t.tx;
 if(resT[i]!==rt||resA[i]<=0){const n=nearestRes(rt,t.tx,t.ty,9,false,u.nav);if(n<0){if(u.carry>0&&u.ct===RTN[rt]){t.ph='ret';t.end=1;return}u.task=null;return}t.tx=n%W;t.ty=(n/W)|0;i=n;u.path=null}
 if(rectDist(u.x,u.y,t.tx,t.ty,1,1)<=(u.nav?1.1:.8)){u.path=null;faceTo(u,t.tx+.5,t.ty+.5);const ctn=RTN[rt];if(u.ct!==ctn){u.carry=0;u.ct=ctn}
  const kind=rt===4?'berry':rt===5?'fish':t.rt;const a=Math.min(gRate(u,kind)*guildNear(u.o,t.tx,t.ty)*dt,resA[i]);u.carry+=a;resA[i]-=a;u.work=1;u.an+=dt*7;
  if(resA[i]<=.001)deplete(i);
  const cap=P[u.o].m.carry*(u.nav?2:1);if(u.carry>=cap){u.carry=cap;t.ph='ret';u.path=null}return}
 // stood still for a while without reaching it? switch to another patch of the same resource
 if(stalled(u,'g',dt,6)){{t.skip=t.skip||[];t.skip.push(i);if(u.partial&&(t.pf=(t.pf||0)+1)>=2)noReachPatch(u,i,rt);else noReach(u,i);let best=-1,bd=1e9;const R=12,x0=u.x|0,y0=u.y|0;
   for(let y=Math.max(0,y0-R);y<Math.min(H,y0+R);y++)for(let x=Math.max(0,x0-R);x<Math.min(W,x0+R);x++){const j=y*W+x;if(resT[j]!==rt||resA[j]<=0||t.skip.includes(j)||u._nr[j]>S.t)continue;const dd=Math.hypot(x+.5-u.x,y+.5-u.y);if(dd<bd){bd=dd;best=j}}
   u.path=null;if(best>=0){t.tx=best%W;t.ty=(best/W)|0}else if(u.carry>0){t.ph='ret';t.end=1}else u.task=null;return}}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;pathRect(u,t.tx,t.ty,t.tx,t.ty,true);
  if(u.partial&&u.path.length<1){t.bad=(t.bad||0)+1;if(t.bad>3){if((t.pf=(t.pf||0)+1)>=2)noReachPatch(u,i,rt);else noReach(u,i);const n=nearestResFor(u,rt,10);if(n>=0&&n!==i){t.tx=n%W;t.ty=(n/W)|0;t.bad=0}else u.task=null}}}
 step(u,dt)}
function doReturn(u,t,dt){let b=t.drop&&ents.get(t.drop);
 if(!b||b.dead||b.built<1||b.o!==u.o){b=nearestDrop(u.o,u.ct||'food',u.x,u.y,u.nav);t.drop=b?b.id:0;u.path=null;
  if(!b){if(u.o===0)toastOnce('drop'+u.ct,u.nav?'Build a Dock so boats can drop off fish':`Build a ${u.ct==='food'?'Farmstead':'Storehouse'} near your workers to drop off ${u.ct}`);u.task=null;return}}
 if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<=(u.nav?1.15:.85)){if(u.ct){P[u.o].res[u.ct]+=u.carry;P[u.o].st.gath+=u.carry}u.carry=0;t.ph=null;t.drop=0;u.path=null;
  if(t.end||(t.k==='hunt'&&!ents.has(t.id))||(t.k==='field'&&!ents.has(t.id)))u.task=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;pathRect(u,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);
  if(u.partial&&!u.path.length){t.drop=0;t.rbad=(t.rbad||0)+1;
   // boxed in (a new building sealed a pocket of trees, etc.): hop to the nearest spot that can reach the drop, or give up
   if(t.rbad>4){t.rbad=0;if(!unboxTo(u,b)){u.task=null;u.path=null}}}else t.rbad=0}
 step(u,dt)}
// A unit left standing inside a wall, building or tree it cannot walk on (a siege tower left or was burnt while
// soldiers were up on the wall, or a game was loaded while they were) steps out to the nearest open ground.
function freeTick(){for(const u of units){if(u.dead||u.gar||u.cargoIn||u.nav)continue;const i=(u.y|0)*W+(u.x|0);
 if(!block[i]||pass(i,u.o,mvNav(u))){u._blk=0;continue}if((u._blk=(u._blk||0)+1)<2)continue;
 const cx=u.x|0,cy=u.y|0;let best=null,bd=1e9;for(let r=1;r<=5&&!best;r++)for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r||!passXY(x,y,u.o,mvNav(u)))continue;const d=Math.hypot(x+.5-u.x,y+.5-u.y);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}
 if(best){u.x=best.x;u.y=best.y;u.path=null;u.mv=0;u._blk=0}}}
function unboxTo(u,b){const nv=mvNav(u),cx=u.x|0,cy=u.y|0,c=[];
 for(let y=cy-4;y<=cy+4;y++)for(let x=cx-4;x<=cx+4;x++){if((x===cx&&y===cy)||!passXY(x,y,u.o,u.nav))continue;c.push([Math.hypot(x-cx,y-cy),x,y])}
 c.sort((a,b2)=>a[0]-b2[0]);
 for(let k=0;k<Math.min(c.length,14);k++){const [,x,y]=c[k];const r=findPath(u.o,nv,x+.5,y+.5,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);
  if(!r.partial){u.x=x+.5;u.y=y+.5;u.path=null;u.rp=0;return true}}
 return false}
function doHunt(u,t,dt){if(t.ph==='ret')return doReturn(u,t,dt);const a=ents.get(t.id);
 if(!a||a.dead||a.food<=0){if(u.carry>0){t.ph='ret';t.end=1;return}const n=nearestHunt(u,u.x,u.y,10);if(n){t.id=n.id;return}u.task=null;return}
 const d=Math.hypot(a.x-u.x,a.y-u.y);
 // can't reach it (cliff, crowd, water)? after a while give up on this animal and look for another
 // (live animal: "reached" means in striking range, so a villager parked just outside it on a blocked tile also gives up)
 if(d>(a.carc?.8:(uRng(u)>0?uRng(u):.75))&&stalled(u,'h',dt,6)){a.noR=a.noR||{};a.noR[u.o]=S.t+120;const n=nearestHunt(u,u.x,u.y,10);u.path=null;if(n){t.id=n.id}else if(u.carry>0){t.ph='ret';t.end=1}else u.task=null;return}
 if(!a.carc){const rng=uRng(u);if(d<=(rng>0?rng:.75)){u.path=null;faceTo(u,a.x,a.y);if(u.cd<=0){u.cd=Math.max(1,uRate(u)*.8);u.swing=.3;const dm=Math.max(4,uAtk(u));if(rng>0)shoot(u.x,u.y-.35,a,dm,u.o,u.id,'arrow');else hitAnimal(a,dm,u.id)}return}
  if(!u.path||!u.path.length||u.rp<=0){if(u.rp<=0&&!pathBusy(u)){u.rp=.5;goPoint(u,a.x,a.y)}}step(u,dt);return}
 if(d<=.8){u.path=null;faceTo(u,a.x,a.y);if(u.ct!=='food'){u.carry=0;u.ct='food'}const am=Math.min(gRate(u,'hunt')*dt,a.food);u.carry+=am;a.food-=am;u.work=1;u.an+=dt*7;
  if(a.food<=.01){a.dead=true;ents.delete(a.id);animals.splice(animals.indexOf(a),1)}
  if(u.carry>=P[u.o].m.carry*(ud(u).hunter?2:1)||a.dead){t.ph='ret';u.path=null}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;goPoint(u,a.x,a.y)}step(u,dt)}
function doField(u,t,dt){if(t.ph==='ret')return doReturn(u,t,dt);const f=ents.get(t.id);
 if(!f||f.dead||f.o!==u.o){u.task=null;return}
 if(f.built<1){u.task={k:'build',id:f.id,q:[],thenField:1};return}
 f.slots=f.slots.filter(id=>{const w=ents.get(id);return w&&w.task&&w.task.k==='field'&&w.task.id===f.id});
 const isC=f.type==='corral';if(f.slots.indexOf(u.id)<0){if(f.slots.length>=(isC?3:5)){if(isC){u.task=null;return}const g=freeField(u.o,u.x,u.y,20);if(g&&g!==f){t.id=g.id;t.px=0;return}u.task=null;return}f.slots.push(u.id)}
 if(!t.px){const k=f.slots.indexOf(u.id);const sp=isC?[[-.45,.7],[2.45,1.2],[1,2.45]][k%3]:[[.6,.6],[2.4,.6],[1.5,1.5],[.6,2.4],[2.4,2.4]][k%5];t.px=f.x+sp[0];t.py=f.y+sp[1]}
 if(Math.hypot(u.x-t.px,u.y-t.py)<.3){u.path=null;if(u.ct!=='food'){u.carry=0;u.ct='food'}u.carry+=gRate(u,'farm')*(isC?1.1:nearMill(f)?1.15:1)*(nearWell(f)?1.1:1)*droughtMul(u.o)*guildNear(u.o,f.x,f.y)*dt;u.work=1;u.an+=dt*6;
  if(u.carry>=P[u.o].m.carry){t.ph='ret';u.path=null}return}
 // can't reach its spot in the field? if it is on or right beside the field, farm from where it stands; otherwise try another field
 if(stalled(u,'f',dt,6)){const inF=u.x>f.x-.6&&u.x<f.x+f.w+.6&&u.y>f.y-.6&&u.y<f.y+f.h+.6;if(inF){t.px=u.x;t.py=u.y;return}/* boxed in (a new building sealed a pocket)? hop to the nearest spot that can reach the field */if(u.partial&&(t.ub=(t.ub||0)+1)<=2&&unboxTo(u,f))return;f.slots=f.slots.filter(id=>id!==u.id);/* nobody can get to this field for now: leave it alone for a minute */f.badT=S.t+60;const g=freeField(u.o,u.x,u.y,20);if(g&&g!==f){t.id=g.id;t.px=0;t.ub=0}else u.task=null;u.path=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;goPoint(u,t.px,t.py)}step(u,dt)}
function doBuild(u,t,dt){const b=ents.get(t.id);
 if(!b||b.dead||b.o!==u.o||(b.built>=1&&b.hp>=bMaxHp(b)))return nextBuild(u,t,b);
 let d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);const sea=d>.85&&seaWallT(b.type)&&seaB(b);
 if(sea){if(t.spId!==b.id){t.spId=b.id;t.sp=seaStand(b,u);u.path=null}if(!t.sp)return nextBuild(u,t,null);if(Math.hypot(u.x-t.sp.x,u.y-t.sp.y)<.9)d=0}
 if(d<=.85){u.path=null;u.work=1;u.an+=dt*7;const c=ec(b);faceTo(u,c.x,c.y);const mx=bMaxHp(b),tm=B[b.type].tm;const k=P[u.o].m.build*(ud(u).tag==='vil'?1:.7)*(S.sandbox&&u.o===0?4:1);
  if(b.built<1){if(!b.started){b.started=1;evict(b)}b.built=Math.min(1,b.built+k*dt/tm);b.hp=Math.min(mx,b.hp+mx*k*dt/tm);if(b.built>=1)onBuilt(b)}
  else{const add=Math.min(mx-b.hp,mx*k*dt/(tm*2)),f=add/mx*.5,pp=P[u.o],c=B[b.type].cost;if(R4.some(r=>c[r]&&pp.res[r]<c[r]*f)){if(u.o===0)toastOnce('rep','Not enough resources to keep repairing',15);return nextBuild(u,t,null)}for(const r in c)pp.res[r]-=c[r]*f;b.hp+=add}return}
 // can't get to the foundation (walled in, crowded, across water)? stop waiting; a computer player gives up a site no one can reach
 if(stalled(u,'b',dt,6)){{b.noR=b.noR||{};b.noR[u.o]=S.t+60;b.stallN=(b.stallN||0)+1;
   if(P[u.o].ai&&b.built<.05&&b.stallN>=4){refund(P[u.o],B[b.type].cost,1-b.built);kill(b,0,true);return}return nextBuild(u,t,b)}}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;if(sea)goPoint(u,t.sp.x,t.sp.y);else pathRect(u,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);if(u.partial&&!u.path.length){t.bad=(t.bad||0)+1;if(t.bad>3)return nextBuild(u,t,null)}}
 step(u,dt)}
function nextBuild(u,t,b){u.path=null;let nb=null;
 if(t.q&&t.q.length){t.q=t.q.filter(id=>{const e=ents.get(id);return e&&e.built<1&&e.o===u.o});let bd=1e9;for(const id of t.q){const e=ents.get(id);const d=rectDist(u.x,u.y,e.x,e.y,e.w,e.h);if(d<bd){bd=d;nb=e}}}
 if(!nb){let bd=14;for(const e of blds){if(e.o!==u.o||e.built>=1||e.dead||(b&&e.id===b.id)||(e.noR&&e.noR[u.o]>S.t))continue;const d=rectDist(u.x,u.y,e.x,e.y,e.w,e.h);if(d<bd){bd=d;nb=e}}}
 if(nb){t.id=nb.id;t.bad=0;return}
 if(b&&!b.dead&&b.o===u.o&&canGather(u,'farm')){const ty=b.type;
  if(ty==='field'&&(ud(u).tag==='vil'||t.thenField)){u.task={k:'field',id:b.id};return}
  if(ty==='corral'&&ud(u).tag==='vil'&&b.slots.filter(id=>{const e=ents.get(id);return e&&e.task&&e.task.id===b.id}).length<3){u.task={k:'field',id:b.id};return}
  if(ty==='storehouse'&&autoGather(u,['wood','gold','stone'],b))return;
  if(ty==='farmstead'){if(autoGather(u,['food'],b))return;const f=freeField(u.o,b.x,b.y,8);if(f){u.task={k:'field',id:f.id};return}}}
 if(t.prev){u.task=t.prev;return}
 u.task=null}
function doTrade(u,t,dt){let a=ents.get(t.a),b=ents.get(t.b);if(!a||!b||a.dead||b.dead||a.o!==u.o||(b.o!==u.o&&!(t.sea&&!isEnemy(u.o,b.o)))){u.task=null;return}
 const dest=t.leg?a:b;if(rectDist(u.x,u.y,dest.x,dest.y,dest.w,dest.h)<=.9){const d=Math.hypot(a.x-b.x,a.y-b.y);const g=Math.max(5,Math.round(.03*d*d*embMul(u.o)*P[u.o].m.trade*(t.sea?(b.o!==u.o?1.4:1.1):1)));P[u.o].res.gold+=g;P[u.o].st.gath+=g;if(u.o===0&&isVisibleTo0(u))fx.push({k:'gold',x:u.x,y:u.y,t:0,life:1.2,v:g});t.leg=t.leg?0:1;u.path=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.5;pathRect(u,dest.x,dest.y,dest.x+dest.w-1,dest.y+dest.h-1,true)}/* a cart that cannot get through gives up instead of pushing forever */if(stalled(u,'tr',dt,12)){u.task=null;u.path=null;u.noTr=S.t+90;if(u.o===0&&!P[0].ai)toastOnce('cartstuck','A trade cart cannot reach its market.');return}step(u,dt)}
const isVisibleTo0=u=>vis[(u.y|0)*W+(u.x|0)];
function separate(){const n=units.length;const cell=new Map();for(let i=0;i<n;i++){const a=units[i];if(a.gar)continue;const k=((a.x|0)>>1)*4096+((a.y|0)>>1);let l=cell.get(k);if(!l){l=[];cell.set(k,l)}l.push(a)}
 for(const [k,l] of cell){const cx=Math.floor(k/4096),cy=k%4096;const near=[];for(let dx=0;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(dx===0&&dy<0)continue;const m=cell.get((cx+dx)*4096+cy+dy);if(m)near.push(m)}
  for(let i=0;i<l.length;i++){const a=l[i];for(const m of near){for(let j=(m===l?i+1:0);j<m.length;j++){const b=m[j];if(a.nav!==b.nav||a.air!==b.air||a.fl||b.fl)continue;
   const dx=b.x-a.x,dy=b.y-a.y;const mm=(a.r+b.r)*.8,d2=dx*dx+dy*dy;if(d2>=mm*mm)continue;
   const ia=!a.task&&b.task&&b.task.grp,ib=!b.task&&a.task&&a.task.grp;const wa=a.work||ud(a).tag==='sie'?.15:ia?.3:1,wb=b.work||ud(b).tag==='sie'?.15:ib?.3:1;let d=Math.sqrt(d2),nx,ny;if(d<1e-4){nx=Math.random()-.5;ny=Math.random()-.5;d=.01}else{nx=dx/d;ny=dy/d}
   const push=(mm-d)*.25;const ax=a.x-nx*push*wa,ay=a.y-ny*push*wa,bx=b.x+nx*push*wb,by=b.y+ny*push*wb;
   if(passXY(Math.floor(ax),Math.floor(ay),a.o,a.air?3:a.nav)){a.x=ax;a.y=ay}if(passXY(Math.floor(bx),Math.floor(by),b.o,b.air?3:b.nav)){b.x=bx;b.y=by}}}}}}

const peaceWolf=()=>S.t<60||S.sandbox;

/* ---------- navies: transports that carry armies, fire ships, demolition ships ---------- */
const isTransport=u=>!!(u&&U[u.type]&&U[u.type].cap);
function shoreNear(x,y,maxR=14){let best=null,bd=1e9;const x0=Math.max(1,Math.floor(x-maxR)),x1=Math.min(W-2,Math.ceil(x+maxR)),y0=Math.max(1,Math.floor(y-maxR)),y1=Math.min(H-2,Math.ceil(y+maxR));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(ter[i]!==1||block[i])continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]){coast=true;break}}if(!coast)continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best={x:xx+.5,y:yy+.5}}}return best}
/* the open sea is the largest body of water: fleets handed out by missions must start on it, never in a pond or a walled-off corner */
function seaMap(){const c=new Int32Array(N),sz=[0];let id=0;const q=new Int32Array(N);for(let s0=0;s0<N;s0++){if(c[s0]||ter[s0]!==1)continue;id++;let h=0,t=0;q[t++]=s0;c[s0]=id;while(h<t){const i=q[h++],x=i%W;if(block[i])continue;if(x>0&&!c[i-1]&&ter[i-1]===1){c[i-1]=id;q[t++]=i-1}if(x<W-1&&!c[i+1]&&ter[i+1]===1){c[i+1]=id;q[t++]=i+1}if(i>=W&&!c[i-W]&&ter[i-W]===1){c[i-W]=id;q[t++]=i-W}if(i<N-W&&!c[i+W]&&ter[i+W]===1){c[i+W]=id;q[t++]=i+W}}sz.push(t)}let big=0;for(let k=1;k<sz.length;k++)if(sz[k]>sz[big])big=k;return {c,big}}
function openShore(x,y,maxR=14){const m=seaMap();let best=null,bd=1e9;for(let yy=1;yy<H-1;yy++)for(let xx=1;xx<W-1;xx++){const i=yy*W+xx;if(m.c[i]!==m.big||block[i])continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d>maxR||d>=bd)continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]){coast=true;break}}if(coast){bd=d;best={x:xx+.5,y:yy+.5}}}return best||shoreNear(x,y,maxR)}
function seaSpots(w,n){const m=seaMap(),a=spotsNear(w,n*4,1).filter(q=>m.c[(q.y|0)*W+(q.x|0)]===m.big);return a.length?a.slice(0,n):spotsNear(w,n,1)}
function landSpots(s,n){const out=[];for(let r=1;r<=4&&out.length<n;r++)for(let dy=-r;dy<=r&&out.length<n;dy++)for(let dx=-r;dx<=r&&out.length<n;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=Math.floor(s.x)+dx,y=Math.floor(s.y)+dy;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i])continue;out.push({x:x+.5,y:y+.5})}return out}
function unloadShip(s){const ids=(s.cargo||[]).filter(id=>ents.has(id));const sp=landSpots(s,ids.length);if(!sp.length){if(s.o===0)toast('Bring the transport next to the shore to unload.','bad');return false}
 ids.forEach((id,k)=>{const u=ents.get(id);const p=sp[k%sp.length];u.gar=0;u.x=p.x;u.y=p.y;u.path=null;u.task=null});s.cargo=[];if(s.o===0){sfx('ackS');panelDirty=true}return true}
/* loading docks: land units board transports only at a friendly Loading Dock (pier). They form up on the shore beside it and go aboard one at a time
   once the ship is moored there. Unloading still happens on any beach. */
const pierOk=(b,o)=>b.type==='pier'&&b.built>=1&&!b.dead&&gateFriend(b,o);
function pierFor(o,x,y){let best=null,bd=1e9;for(const b of blds){if(!pierOk(b,o))continue;const d=Math.hypot(b.x+1-x,b.y+1-y);if(d<bd){bd=d;best=b}}return best}
function pierMoor(b){let best=null,bs=-1;for(let y=b.y-1;y<=b.y+b.h;y++)for(let x=b.x-1;x<=b.x+b.w;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]!==1||block[i]||occ[i])continue;
  let s=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1&&!block[yy*W+xx])s++}if(s>bs){bs=s;best={x:x+.5,y:y+.5}}}return best}
const pierMoored=(s,b)=>rectDist(s.x,s.y,b.x,b.y,b.w,b.h)<=3.2;
function shipToPier(s,b){if(pierMoored(s,b))return;const m=pierMoor(b);if(m){s.task={k:'move',x:m.x,y:m.y};s.path=null}}
/* any player who already has transports or a dock but no loading dock (old saves, mission set-ups) is given one beside it */
/* would a building on these tiles wall ships into a small pocket of water? */
function seaSeals(x,y,w,h){const inF=(xx,yy)=>xx>=x&&xx<x+w&&yy>=y&&yy<y+h,seenS=new Set();
 for(let yy=y-1;yy<=y+h;yy++)for(let xx=x-1;xx<=x+w;xx++){if(inF(xx,yy)||xx<0||yy<0||xx>=W||yy>=H)continue;const s=yy*W+xx;if(ter[s]!==1||block[s]||seenS.has(s))continue;
  const q=[s],mine=new Set([s]);let open=false;while(q.length){const i=q.pop(),cx=i%W,cy=(i/W)|0;if(mine.size>=90){open=true;break}for(let k=0;k<4;k++){const nx=cx+DX[k],ny=cy+DY[k];if(nx<0||ny<0||nx>=W||ny>=H||inF(nx,ny))continue;const j=ny*W+nx;if(ter[j]!==1||block[j]||mine.has(j))continue;if(seenS.has(j)){open=true;break}mine.add(j);q.push(j)}if(open)break}
  if(!open)return true;for(const j of mine)seenS.add(j)}
 return false}
/* Loading Docks were removed in v115: clear any left in an old save */
function pierPurge(){if(!S)return;for(const b of blds.slice())if(b.type==='pier')kill(b,null,true)}
function doBoard(u,t,dt){const s=ents.get(t.id);if(!s||s.dead||s.o!==u.o||(s.cargo||[]).length>=U[s.type].cap){u.task=null;return}
 /* the ship moors at a shore tile; troops form up on the beach beside it and go aboard one at a time */
 if(!s.moor){const sp=shoreNear(u.x,u.y,20);if(!sp){u.noFer=S.t+60;u.task=null;return}s.moor={x:sp.x,y:sp.y};s.moorT=S.t}
 let m=s.moor,moored=Math.hypot(s.x-m.x,s.y-m.y)<2.4;
 if(!moored&&!s.task){if(S.t-(s.moorT||0)>25){/* the ship cannot get there: board where she lies */const sp=shoreNear(s.x,s.y,20);if(sp){s.moor=m={x:sp.x,y:sp.y};s.moorT=S.t}}s.task={k:'move',x:m.x,y:m.y};s.path=null}
 if(t.px==null||t.mx!==m.x||t.my!==m.y){const sp=landSpots(m,18);if(!sp.length){u.noFer=S.t+60;u.task=null;return}s._qn=((s._qn||0)+1)%sp.length;const q=sp[s._qn];t.px=q.x;t.py=q.y;t.mx=m.x;t.my=m.y;t.n=0;t.at=0;u.path=null}
 const dm=Math.hypot(u.x-m.x,u.y-m.y);
 if(Math.hypot(t.px-u.x,t.py-u.y)<1.1||dm<(moored?3.2:1.8)||t.at){u.path=null;if(moored&&!(s.loadT>S.t)){s.loadT=S.t+.28;(s.cargo||(s.cargo=[])).push(u.id);u.gar=s.id;u.task=null;if(s.o===0)panelDirty=true}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>6){if(dm<5){t.at=1;return}if(u.o===0)toastOnce('board','Some units cannot reach the ship.');u.noFer=S.t+60;u.task=null;return}u.rp=.6;goPoint(u,t.px,t.py)}
 if(stalled(u,'bd',dt,12)){if(dm<5){t.at=1;u.path=null;return}u.noFer=S.t+60;u.task=null;u.path=null;return}step(u,dt)}
function doLand(u,t,dt){if(!t.sx){const sp=shoreNear(t.x,t.y);if(!sp){if(u.o===0)toast('No shore near there to land.','bad');u.task=null;return}t.sx=sp.x;t.sy=sp.y}
 if(Math.hypot(t.sx-u.x,t.sy-u.y)<.9){u.path=null;u.task=null;unloadShip(u);return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>5){u.task=null;if(!u.fer)unloadShip(u);return}u.rp=.5;goPoint(u,t.sx,t.sy)}step(u,dt)}
function cargoFollow(){for(const s of units){if(!s.cargo||!s.cargo.length)continue;for(const id of s.cargo){const u=ents.get(id);if(u){u.x=s.x;u.y=s.y}}}}
function demoBlast(u,e){const x=e.k==='b'?e.x+e.w/2:e.x,y=e.k==='b'?e.y+e.h/2:e.y;for(const q of [...units,...blds]){if(q===e||!isEnemy(u.o,q.o))continue;const d=q.k==='b'?rectDist(x,y,q.x,q.y,q.w,q.h):Math.hypot(q.x-x,q.y-y);if(d<1.8)hit(q,60*(1-d/2),u.o,u.id)}
 for(let k=0;k<8;k++)fx.push({k:'dust',x:x+(Math.random()-.5)*1.5,y:y+(Math.random()-.5)*1.5,t:0,life:.9,s:.7});sfx('crash',x,y);kill(u,u.o)}

function hiGround(u,e){if(!elevL||u.nav)return 0;const c=e.k==='b'?{x:e.x+e.w/2,y:e.y+e.h/2}:e;const a=elevL[(u.y|0)*W+(u.x|0)],b=elevL[(c.y|0)*W+(c.x|0)];return a>b?1:a<b?-1:0}

/* ---------- buildings ---------- */
/* the unit type a player of this age gets in place of an older one (follows ERA_CONV and that player's upgrades) */
function eraType(p,t){for(const [ph,from,to0] of ERA_CONV){if(p.phase<ph)continue;if(from.indexOf(t)>=0||(U[t]&&U[t].uu&&from.indexOf(U[t].tag==='cav'?'UUC':'UUF')>=0)){let to=to0,n=0;while(p.upg&&p.upg[to]&&n++<12)to=p.upg[to];if(U[to])t=to}}return t}
/* nations change their name with the age: [Industrial and Great War, World War and Modern] */
const CIV_ERA={english:['British Empire','United Kingdom'],french:['French Empire','French Republic'],germans:['German Empire','German Federation'],castilians:['Kingdom of Spain','Spanish Republic'],byzantines:['Kingdom of Greece','Hellenic Republic'],saracens:['Sultanate of Egypt','Arab Republic'],
 vikings:['Kingdom of Denmark','Nordic Alliance'],celts:['Kingdom of Ireland','Irish Republic'],japanese:['Empire of Japan','State of Japan'],chinese:['Qing Empire','Republic of China'],mongols:['Mongol Khanate','Mongolian Republic'],scots:['Kingdom of Scotland','Scottish Republic'],
 poles:['Polish Commonwealth','Polish Republic'],rus:['Russian Empire','Soviet Union'],ottomans:['Ottoman Empire','Turkish Republic'],persians:['Persian Empire','Imperial State of Iran'],koreans:['Korean Empire','Republic of Korea'],malians:['Mali Empire','Republic of Mali'],ethiopians:['Ethiopian Empire','Ethiopian Empire']};
function civEra(p){const e=CIV_ERA[p.civ],n=!e||p.phase<6?CIVS[p.civ].n:e[p.phase>=8?1:0];if(p.civN!==n)p.civN=n}
function eraOut(p,t){for(const [ph,from] of ERA_CONV)if(p.phase>=ph&&(from.indexOf(t)>=0||(U[t]&&U[t].uu&&from.indexOf(U[t].tag==='cav'?'UUC':'UUF')>=0)))return true;return false}
function trainList(b){const d=B[b.type];if(!d.train)return[];const p=P[b.o],civ=CIVS[p.civ];const tl=eraPick(ERA_TRAIN[b.type],p.phase)||d.train.filter(t=>t==='UU'||t==='HERO'||!eraOut(p,t));return [...new Set(tl.map(t=>{t=t==='UU'?civ.uu:t==='HERO'?civ.hero:t;let n=0;while(p.upg&&p.upg[t]&&n++<12)t=p.upg[t];return t}))].filter(t=>U[t]&&!(U[t].custom&&P[b.o].ai))}
/* era shift: runs whenever a player's phase is not the one we last handled (age-up, load, scenarios, test hooks) */
function eraShift(p){if(!p)return;civEra(p);if(p._era===p.phase)return;const first=p._era==null;p._era=p.phase;if(p.phase<4)return;let nU=0,nB=0;
 // free line upgrades from the age before last
 for(let k=0;k<6;k++){let any=0;for(const id in TECH){const t=TECH[id];if(!t.upg||t.ph<5||t.ph>p.phase-1||p.techs.indexOf(id)>=0||(t.req&&p.techs.indexOf(t.req)<0))continue;p.techs.push(id);p.upg=p.upg||{};p.upg[t.upg.from]=t.upg.to;for(const u of units)if(u.o===p.i&&u.type===t.upg.from){const f=u.hp/uMaxHp(u);u.type=t.upg.to;u._sp=null;u.hp=f*uMaxHp(u)}for(const b of blds)if(b.o===p.i)for(const q of b.queue)if(q.u===t.upg.from)q.u=t.upg.to;for(const b of blds)if(b.o===p.i&&b.queue.some(q=>q.t===id)){b.queue=b.queue.filter(q=>q.t!==id);for(const r in t.cost)p.res[r]+=t.cost[r]}any=1}if(!any)break}
 let nT=0;if(p.phase>=5){const hb=blds.filter(b=>b.o===p.i).map(b=>[b,b.hp/bMaxHp(b)]),hu=units.filter(u=>u.o===p.i).map(u=>[u,u.hp/uMaxHp(u)]);for(const id in TECH){const t=TECH[id];if(t.up||t.upg||t.ph>p.phase-4||p.techs.indexOf(id)>=0)continue;p.techs.push(id);nT++;for(const b of blds)if(b.o===p.i&&b.queue.some(q=>q.t===id)){b.queue=b.queue.filter(q=>q.t!==id);for(const r in t.cost)p.res[r]+=t.cost[r]}}if(nT){recomputeMods(p);for(const [b,f] of hb)b.hp=Math.max(1,f*bMaxHp(b));for(const [u,f] of hu)u.hp=Math.max(1,f*uMaxHp(u))}}
 const res=t=>{let n=0;while(p.upg&&p.upg[t]&&n++<12)t=p.upg[t];return t};
 for(const [ph,from,to0] of ERA_CONV){if(p.phase<ph)continue;const to=res(to0),D=U[to];if(!D)continue;const hit=t=>from.indexOf(t)>=0||(U[t]&&U[t].uu&&from.indexOf(U[t].tag==='cav'?'UUC':'UUF')>=0);
  for(const u of units){if(u.o!==p.i||u.dead||!hit(u.type)||ud(u).hero||!!U[u.type].nav!==!!D.nav)continue;const f=u.hp/uMaxHp(u);u.type=to;u._sp=null;u.r=RAD[D.tag]||.3;u.hp=Math.max(1,f*uMaxHp(u));if(u.task&&(u.task.k==='gather'||u.task.k==='dock'))u.task=null;nU++}
  for(const b of blds)if(b.o===p.i)for(const q of b.queue)if(q.u&&hit(q.u))q.u=to}
 for(const [ph,from,to] of ERA_BLD){if(p.phase<ph||!B[to])continue;for(const b of blds){if(b.o!==p.i||b.type!==from)continue;const f=b.hp/bMaxHp(b);b.type=to;b.hp=Math.max(1,f*bMaxHp(b));b.cd=0;nB++}}
 if(nT&&p.i===0&&!first)toast(nT+' old skill'+(nT>1?'s are':' is')+' now common knowledge (learned free).','good');if(nT&&typeof panelDirty!=='undefined')panelDirty=true;if(nU||nB){evictSprites(p.i);if(typeof panelDirty!=='undefined')panelDirty=true;if(p.i===0&&!first)toast('Your realm moves with the times: '+(nU?nU+' old unit'+(nU>1?'s':'')+' re-equipped':'')+(nU&&nB?', ':'')+(nB?nB+' old building'+(nB>1?'s':'')+' rebuilt':'')+'.','good')}}
function eraTick(){if(typeof P==='undefined'||!P)return;for(const p of P)if(p&&p.alive!==false&&p._era!==p.phase)eraShift(p)}

function spawn(b,type){const nav=!!U[type].nav;const p=freeAround(b,null,null,U[type].air?3:nav);
 if(type==='sheep'){const a=mkAnimal('sheep',p.x,p.y,b.o);a.hx=p.x;a.hy=p.y;P[b.o].st.trained++;return a}
 const u=mkUnit(type,b.o,p.x,p.y);P[b.o].st.trained++;if(b.o===0)sfx('ready');u.home={x:p.x,y:p.y};
 const r=b.rally;if(r&&!nav){if(r.rt&&canGather(u,r.rt==='food'?'berry':r.rt)&&resT[r.ty*W+r.tx]===RT[r.rt])u.task={k:'gather',rt:r.rt,tx:r.tx,ty:r.ty};
  else if(r.bid&&ents.has(r.bid)&&canBuild(u)){const e=ents.get(r.bid);if(e.o===u.o){if(e.type==='field'&&e.built>=1)u.task={k:'field',id:e.id};else if(e.built<1)u.task={k:'build',id:e.id,q:[]};else if(B[e.type].gar)u.task={k:'gar',id:e.id}}}
  else u.task={k:'move',x:r.x,y:r.y}}
 else if(nav&&type==='fishboat'){const i=nearestRes(5,b.x+1,b.y+1,20,false,true);if(i>=0)u.task={k:'gather',rt:'fish',tx:i%W,ty:(i/W)|0}}
 else if(nav&&r){u.task={k:'move',x:r.x,y:r.y}}
 return u}
function phaseCount(p,ph){let n=0;for(const b of blds){if(b.o!==p.i||b.built<1)continue;const d=B[b.type];if(d.wall||d.flat||b.type==='outpost'||b.type==='palisade')continue;if(ph===0||d.ph>=1)n++}return n}
function phaseReady(p,id){const t=TECH[id];if(!t.up)return true;return phaseCount(p,t.ph)>=t.need}
function applyTech(p,id){const t=TECH[id];if(t.upg){p.upg=p.upg||{};p.upg[t.upg.from]=t.upg.to;for(const u of units){if(u.o!==p.i||u.type!==t.upg.from)continue;const f=u.hp/uMaxHp(u);u.type=t.upg.to;u._sp=null;u.hp=f*uMaxHp(u)}for(const b of blds)if(b.o===p.i)for(const q of b.queue)if(q.u===t.upg.from)q.u=t.upg.to;if(p.i===0){toast(TECH[id].n+' upgrade complete!','good');sfx('ready')}panelDirty=true;lastSig='';}
 if(t.up){const bb=blds.filter(b=>b.o===p.i).map(b=>[b,b.hp/bMaxHp(b)]);evictSprites(p.i);p.phase=t.up;recomputeMods(p);for(const [b,f] of bb)b.hp=f*bMaxHp(b);eraShift(p);if(p.i===0){toast('You have entered the '+PHASE[p.phase]+' Phase!','good');sfx('fanfare');chron(`Our realm entered the ${PHASE[p.phase]} Phase.`)}else{if(isEnemy(0,p.i))chron(`Word came that the ${p.civN} had entered the ${PHASE[p.phase]} Phase.`);if(vis0(p))toast(p.civN+' entered the '+PHASE[p.phase]+' Phase','bad')}panelDirty=true;return}
 const before=blds.filter(b=>b.o===p.i).map(b=>[b,b.hp/bMaxHp(b)]);const ub=units.filter(u=>u.o===p.i).map(u=>[u,u.hp/uMaxHp(u)]);
 p.techs.push(id);recomputeMods(p);for(const [b,f] of before)b.hp=f*bMaxHp(b);for(const [u,f] of ub)u.hp=f*uMaxHp(u);
 if(p.i===0)sfx('ready');panelDirty=true}
const vis0=p=>true;
function recomputeMods(p){p.m=newMods();p.m.bhp+=[0,0,.1,.25,.35,.45,.55,.65,.75,.85][p.phase||0];CIVS[p.civ].mods(p.m);for(const k of p.techs)(TECH[k].fx&&TECH[k].fx(p.m))}
function inQueue(o,id){return blds.some(b=>b.o===o&&b.queue.some(q=>q.t===id))}
function techOk(p,id){const t=TECH[id];if(t.up)return p.phase===t.ph&&!inQueue(p.i,id);return p.phase>=t.ph&&p.techs.indexOf(id)<0&&!inQueue(p.i,id)&&(!t.req||p.techs.indexOf(t.req)>=0)&&!(TECH_OUT[id]&&p.phase>=TECH_OUT[id])&&!(t.upg&&eraOut(p,t.upg.from))}
function unitOk(p,type,b){const d=U[type];if(p.phase<d.ph)return false;if(type==='train'){/* one goods train for each station */let st=0,tr=0;for(const x of blds)if(x.o===p.i&&x.type==='station'){if(x.built>=1)st++;tr+=x.queue.filter(q=>q.u==='train').length}for(const u of units)if(u.o===p.i&&u.type==='train'&&!(u.rt&&u.rt.troop))tr++;if(tr>=Math.max(1,st))return false}if(d.hero){if(p.hero&&ents.has(p.hero))return false;if(blds.some(x=>x.o===p.i&&x.queue.some(q=>q.u===type)))return false}return true}
function qTime(q){const p=1;if(q.u){return U[q.u].tm*Math.pow(q.n||1,.8)}return TECH[q.t].tm}
function updBld(b,dt){const d=B[b.type],p=P[b.o];
 if(b.built<1)return;
 if(d.income&&p.alive!==false){if(!p._facN||(S.tick+b.id)%40===0)p._facN=blds.filter(x=>x.o===b.o&&B[x.type].income&&x.built>=1).length||1;const g=d.income*(p.m.factory||1)*dt/Math.sqrt(p._facN);p.res.gold+=g;p.st.gath+=g}
 if(b.queue.length){const q=b.queue[0];const tm=qTime(q)/(q.u?p.m.train*(b.lvl&&UPG[b.type]&&UPG[b.type].train||1):1);
  if(q.p<tm){q.p+=dt;if(q.t&&q.p>=tm){b.queue.shift();applyTech(p,q.t)}}
  if(q.u&&q.p>=tm){const n=q.n||1;const room=q.u==='sheep'?n:p.popCap-p.pop;if(room>=1){const k=Math.min(n-(q.done||0),room);for(let i=0;i<k;i++)spawn(b,q.u);q.done=(q.done||0)+k;if(q.done>=n)b.queue.shift()}else if(b.o===0)toastOnce('house','You need more houses! Population is full.',20)}}
 if(d.gate&&b.built>=1){if((S.tick+b.id)%4===0){let near=false;if(!b.locked)for(const u of units){if(u.gar||u.air||!gateFriend(b,u.o))continue;if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<1.5){near=true;break}}if(near&&!b.openT)sfx(stoneGate(b.type)?'chain':'creak',b.x+b.w/2,b.y+b.h/2);b.openT=near?1:0}b.open=(b.open||0)+clamp((b.openT||0)-(b.open||0),-dt*(stoneGate(b.type)?1.1:1.8),dt*(stoneGate(b.type)?1.1:1.8))}
 if(b.cp<cpMax(b)&&(!b.capT||S.t-b.capT>1.5))b.cp=Math.min(cpMax(b),b.cp+(3+b.gar.length*2)*dt);
 if(b.gar.length){const h=(d.heal||1)*p.m.heal*dt;for(const id of b.gar){const u=ents.get(id);if(u&&u.hp<uMaxHp(u))u.hp=Math.min(uMaxHp(u),u.hp+h)}}
 if(!peace()&&b.built>=1&&(S.tick+b.id)%20===0&&((d.wall&&p.m.spikes)||(p.m.boil&&(b.type==='tower'||b.type==='castle'||stoneGate(b.type)))))scald(b,p);
 if(d.arr&&!peace()&&(!d.wall||b.gar.length)){b.cd-=dt;if(b.cd<=0){const r=d.arr.r+p.m.rng+(b.lvl&&UPG[b.type]&&UPG[b.type].rng||0)+Math.max(b.w,b.h)/2+((b.type==='tower'||b.type==='castle')?(p.m.towerRng||0):0);const c=ec(b);let e=null,bd=r;
  for(const u of units){if(!isEnemy(b.o,u.o)||u.gar||(d.arr.air&&!u.air)||(u.type==="spy"&&!(u.exposed>S.t))||camoOn(u))continue;const dd=Math.hypot(u.x-c.x,u.y-c.y);if(dd<bd){bd=dd;e=u}}
  if(e){const n=d.arr.fix?d.arr.n:Math.min(14,(b.lvl&&UPG[b.type]&&UPG[b.type].arr||0)+d.arr.n+(d.arr.n?p.m.towerArr*(b.type==='tower'||b.type==='sentry'?1:0):0)+b.gar.filter(id=>{const g=ents.get(id);return g&&ud(g).tag!=='vil'||b.type==='tc'}).length),a=d.arr.a+p.m.atk.p;
   for(let k=0;k<n;k++)shoot(c.x+(Math.random()-.5)*b.w*.6,c.y-.8-(Math.random()*.4),e,dmgTo(a,'p',d.arr.bon||null,e),b.o,b.id,d.arr.kind||'arrow',d.arr.kind==='ball'?.8:0);b.cd=d.arr.cd||2}else b.cd=.4}}}
function scald(b,p){const dm=(b.type==='tower'||b.type==='castle'||stoneGate(b.type))&&p.m.boil?12:0,sp=B[b.type].wall&&p.m.spikes?2:0;const dmg=dm+sp;if(!dmg)return;
 for(const u of units){if(u.gar||!isEnemy(b.o,u.o))continue;if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<.9){hit(u,dmg,b.o);if(Math.random()<.5)fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.5,s:.3})}}}
function autoRepair(p){if(!p.autoRep||peace()&&false)return;let n=0;for(const b of blds){if(n>=3)break;if(b.o!==p.i||b.built<1||b.hp>=bMaxHp(b)*.96||B[b.type].flat||S.t-(b.dmgT||-99)<6)continue;
 const on=units.filter(u=>u.o===p.i&&u.task&&u.task.k==='build'&&u.task.id===b.id).length;if(on>=(b.w>=3?3:1))continue;let best=null,bd=18;
 for(const u of units){if(u.o!==p.i||u.gar||ud(u).tag!=='vil')continue;const t=u.task;if(t&&!(t.k==='gather'||t.k==='field'))continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=u}}
 if(best){assignBuild([best],[b.id]);n++}}}
function ringBell(o,on){const p=P[o];p.bell=on;if(on&&o===0)sfx(p.phase>=7?'siren':'alarm');
 if(on){const tcs=blds.filter(b=>b.o===o&&(b.type==='tc'||b.type==='castle'||b.type==='tower')&&b.built>=1);if(!tcs.length)return;
  for(const u of units){if(u.o!==o||ud(u).tag!=='vil'||u.gar)continue;let best=null,bd=20;for(const b of tcs){if(b.gar.length+units.filter(x=>x.task&&x.task.k==='gar'&&x.task.id===b.id).length>=(B[b.type].gar||0))continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}
   if(best){const prev=u.task&&u.task.k!=='gar'?u.task:null;if(prev)prev.ph=null;u.task={k:'gar',id:best.id,prev};u.path=null}}
  if(o===0)toast('The town bell rings! Villagers take cover.','bad')}
 else{for(const b of blds){if(b.o!==o)continue;const keep=[];for(const id of b.gar){const u=ents.get(id);if(!u)continue;if(ud(u).tag==='vil'){u.gar=0;const q=freeAround(b);u.x=q.x;u.y=q.y;u.path=null}else keep.push(id)}b.gar=keep}
  for(const u of units)if(u.o===o&&u.task&&u.task.k==='gar'&&ud(u).tag==='vil')u.task=u.task.prev||null;if(o===0)toast('All clear. Back to work.')}}
function unload(b){ejectAll(b);panelDirty=true}
/* barter: price in gold for 100 units; buying raises the price, selling lowers it */
function barter(p,res,buy){const pr=p.barter[res];const fee=p.m.barter;if(buy){const cost=Math.round(pr*(1+.2*fee));if(p.res.gold<cost)return false;p.res.gold-=cost;p.res[res]+=100;p.barter[res]=Math.min(400,pr*1.06)}
 else{if(p.res[res]<100)return false;const gain=Math.round(pr*(1-.25*fee));p.res[res]-=100;p.res.gold+=gain;p.barter[res]=Math.max(20,pr*.94)}return true}

/* ---------- territory ---------- */
let terrDirty=true,terrEdges=[];
function computeTerritory(){terrDirty=false;terr.fill(0);const best=new Float32Array(N).fill(9);
 for(const b of blds){const d=B[b.type];if(!d.terr||b.built<1)continue;const cx=b.x+b.w/2,cy=b.y+b.h/2,r=d.terr;
  for(let y=Math.max(0,Math.floor(cy-r));y<=Math.min(H-1,Math.ceil(cy+r));y++)for(let x=Math.max(0,Math.floor(cx-r));x<=Math.min(W-1,Math.ceil(cx+r));x++){const f=Math.hypot(x+.5-cx,y+.5-cy)/r;if(f>1)continue;const i=y*W+x;if(f<best[i]){best[i]=f;terr[i]=b.o+1}}}
 terrEdges=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=terr[i];if(!o)continue;if(x+1>=W||terr[i+1]!==o)terrEdges.push([x+1,y,x+1,y+1,o-1]);if(x===0||terr[i-1]!==o)terrEdges.push([x,y,x,y+1,o-1]);if(y+1>=H||terr[i+W]!==o)terrEdges.push([x,y+1,x+1,y+1,o-1]);if(y===0||terr[i-W]!==o)terrEdges.push([x,y,x+1,y,o-1])}}

/* ---------- real sieges: siege towers, ladders, ram crews, splintering gates ---------- */
let overM=null,overFor=null;
function overMap(){if(overFor!==S||!overM||overM.length!==N){overFor=S;overM=new Uint8Array(N)}return overM}
const isWallB=g=>g&&B[g.type]&&B[g.type].wall&&!B[g.type].gate&&g.type!=='wire';
const mvNav=u=>u.air?3:u.nav?1:U[u.type].amph?4:U[u.type].doze?5:(P[u.o]&&P[u.o].m.ladders&&ud(u).tag==='inf'?2:0);
function towerDock(u,t,dt){const w=ents.get(t.id);if(!w||w.dead||!isWallB(w)){undock(u);u.task=null;return}
 const d=rectDist(u.x,u.y,w.x,w.y,w.w,w.h);if(d<1.25){if(u.dockW!==w.id){undock(u);u.dockW=w.id;const m=overMap();m[w.y*W+w.x]=u.o+1;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const g=ents.get(occ[(w.y+dy)*W+w.x+dx]);if(isWallB(g))m[g.y*W+g.x]=u.o+1}
   if(u.o===0)toast('Siege tower in place! Your soldiers can now climb over this wall.','good',{x:u.x,y:u.y});sfx('creak',u.x,u.y)}u.path=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>8){u.task=null;return}u.rp=.8;pathRect(u,w.x,w.y,w.x,w.y,true)}
 if(stalled(u,'dk',dt,10)){w.noR=w.noR||{};w.noR[u.o]=S.t+90;u.task=null;u.path=null;return}step(u,dt)}
function undock(u){if(!u.dockW)return;const w=ents.get(u.dockW);const m=overMap();if(w){m[w.y*W+w.x]=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const g=ents.get(occ[(w.y+dy)*W+w.x+dx]);if(isWallB(g)&&m[g.y*W+g.x]===u.o+1)m[g.y*W+g.x]=0}}u.dockW=0}
function siegeTick(){const m=overMap();for(const u of units){if(u.type!=='stower'||!u.dockW)continue;if(u.dead||!u.task||u.task.k!=='dock'){undock(u)}}
 for(const b of blds){if(!isWallB(b)||!m[b.y*W+b.x])continue;if(!units.some(u=>u.type==='stower'&&u.dockW===b.id))m[b.y*W+b.x]=0}}
/* ladder and bridge visuals */
function climbFx(g,u,p){if(u.nav)return;const i=(u.y|0)*W+(u.x|0);if(!block[i])return;const w=ents.get(occ[i]);if(!isWallB(w))return;
 g.strokeStyle='#7a5634';g.lineWidth=1.4;const h=(ZMX[w.type]||56)*.8;g.beginPath();g.moveTo(p[0]-5,p[1]+4);g.lineTo(p[0]-3,p[1]-h);g.moveTo(p[0]+3,p[1]+4);g.lineTo(p[0]+5,p[1]-h);g.stroke();g.lineWidth=1;for(let k=0;k<6;k++){const y=p[1]+2-k*(h+2)/6;g.beginPath();g.moveTo(p[0]-4.6+k*.3,y);g.lineTo(p[0]+3.4+k*.3,y);g.stroke()}}
function bridgeFx(g,u,p){if(!u.dockW)return;const w=ents.get(u.dockW);if(!w)return;const q=PJ(w.x+.5,w.y+.5,(ZMX[w.type]||56)*.9);g.strokeStyle='#5a3b20';g.lineWidth=4;g.beginPath();g.moveTo(p[0],p[1]-62);g.lineTo(q[0],q[1]);g.stroke();g.strokeStyle='#8a6a42';g.lineWidth=2.4;g.beginPath();g.moveTo(p[0],p[1]-62);g.lineTo(q[0],q[1]);g.stroke()}
/* splintered gates */
function gateDamageFx(g,b){if(!B[b.type].gate||b.built<1)return;const f=b.hp/bMaxHp(b);if(f>.65)return;const c=PJ(b.x+b.w/2,b.y+b.h/2,(ZMX[b.type]||60)*.3);const n=f<.3?7:4;
 g.strokeStyle=B[b.type].wood?'#3a2412':'#2a2620';g.lineWidth=1.2;for(let k=0;k<n;k++){const a=(b.id*37+k*71)%360/57.3,r=4+((b.id+k*13)%9);g.beginPath();g.moveTo(c[0]+Math.cos(a)*2,c[1]+Math.sin(a)*2);g.lineTo(c[0]+Math.cos(a)*r+((k%3)-1)*2,c[1]+Math.sin(a)*r*.7);g.lineTo(c[0]+Math.cos(a)*(r+4),c[1]+Math.sin(a)*(r+4)*.7);g.stroke()}
 g.fillStyle='#8a6a42';for(let k=0;k<n;k++){const sx=c[0]+(((b.id+k*29)%19)-9),sy=c[1]+16+(((b.id+k*7)%7));g.save();g.translate(sx,sy);g.rotate(k*1.3);g.fillRect(-3,-.7,6,1.4);g.restore()}}
/* lasting rubble */
function drawRubble(r){const c=PJ(r.x+r.w/2,r.y+r.h/2,0);const fade=Math.min(1,(600-r.t)/60);ctx.globalAlpha=fade;footprint(ctx,r.x+.1,r.y+.1,r.w-.2,r.h-.2);ctx.fillStyle='rgba(72,58,42,.55)';ctx.fill();
 const n=6+r.w*r.h*2;for(let k=0;k<n;k++){const h=(r.x*73+r.y*37+k*101)%997;const px=r.x+.2+(h%100)/100*(r.w-.4),py=r.y+.2+((h*7)%100)/100*(r.h-.4);const p=PJ(px,py,0);
  if(k%4===0){ctx.save();ctx.translate(p[0],p[1]-1);ctx.rotate((h%31)/5);ctx.fillStyle='#5a3b20';ctx.fillRect(-7,-1.2,14,2.4);ctx.restore()}else{ctx.fillStyle=['#8a8478','#6a645a','#a8a294'][k%3];ctx.beginPath();ctx.ellipse(p[0],p[1]-1.5,2.5+(h%3),1.6+(h%2),0,0,7);ctx.fill()}}ctx.globalAlpha=1}

/* ---------- map generation ---------- */
const MAPS={mainland:{n:'Mainland',d:'Open land, forests and ponds.',biome:'temp'},rivers:{n:'Rivers',d:'Rivers split the land. Cross at the fords.',biome:'temp'},lakes:{n:'Great Lake',d:'A big lake in the middle. Fish and warships.',biome:'temp'},
 coast:{n:'Coastline',d:'A sea along one side of the map.',biome:'temp'},highlands:{n:'Highlands',d:'Thick forests, narrow clearings, rich in stone.',biome:'temp'},desert:{n:'Desert Oasis',d:'Sand, palm oases and lots of gold.',biome:'desert'},nordic:{n:'Nordic Fjords',d:'Snowy pine forests and cold fjords.',biome:'snow'},
 mediterranean:{n:'Inland Sea',d:'A great sea in the middle. Every kingdom has a shore.',biome:'temp'},blackforest:{n:'Black Forest',d:'Endless woods with a few paths cut through. Wood for days.',biome:'temp'},
 steppe:{n:'Steppe',d:'Wide dry grassland. Few trees, big herds, extra gold.',biome:'steppe'},goldrush:{n:'Gold Rush',d:'A huge gold field in the middle. Fight for it.',biome:'temp'},
 fortress:{n:'Fortress',d:'Everyone starts behind stone walls with towers.',biome:'temp'},mountainpass:{n:'Mountain Pass',d:'Rock ridges you cannot cross. Hold the passes.',biome:'temp'},
 canyon:{n:'Red Canyon',d:'Desert mesas and narrow canyons.',biome:'desert'},marsh:{n:'Marshlands',d:'Shallow bogs, reeds and ponds full of fish.',biome:'temp'},
 alpine:{n:'Alpine Valley',d:'Snowy peaks ring a green valley. Rich in stone.',biome:'snow'},islands:{n:'Islands',d:'Each kingdom on its own island, linked by shallow sandbars.',biome:'temp'},fourcorners:{n:'Four Corners',d:'Four islands, one in each corner, each with its own resources. Deep water all around and no shallows: every expedition goes by boat.',biome:'temp'}};
const MKEYS=Object.keys(MAPS);
const SIZES={s:96,m:128,l:160};const FC=[[.2,.2],[.8,.8],[.8,.2],[.2,.8]];
function makeNoise(seed){const r=mulberry(seed),G=64,g=new Float32Array(G*G);for(let i=0;i<G*G;i++)g[i]=r();const s=t=>t*t*(3-2*t);
 return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const a=g[(yi&63)*G+(xi&63)],b=g[(yi&63)*G+((xi+1)&63)],c=g[((yi+1)&63)*G+(xi&63)],d=g[((yi+1)&63)*G+((xi+1)&63)];const u=s(xf),v=s(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
function setRes(x,y,t){if(x<1||y<1||x>=W-1||y>=H-1)return false;const i=y*W+x;if(ter[i]===4)return false;if(t!==5&&ter[i]===1)return false;if(t===5&&ter[i]!==1)return false;resT[i]=t;resA[i]=RAMT[t];block[i]=1;return true}
function clearRes(i){resT[i]=0;resA[i]=0;if(block[i]===1)block[i]=0}
function genMap(seed,type,size,np){if(type&&type.startsWith('custom:'))return customGen(type.slice(7),np,seed);alloc(SIZES[size]||128,SIZES[size]||128);rnd=mulberry(seed);const mt=MAPS[type];S.biome=mt.biome;
 const n1=makeNoise(seed+7),n2=makeNoise(seed+11),n3=makeNoise(seed+23);const C=W/2;
 let TT=1;const water=(x,y)=>{if(x>=0&&y>=0&&x<W&&y<H)ter[y*W+x]=TT};const blobT=(cx,cy,r,rough,t)=>{TT=t;blobW(cx,cy,r,rough);TT=1};
 const blobW=(cx,cy,r,rough)=>{for(let y=Math.floor(cy-r-3);y<=cy+r+3;y++)for(let x=Math.floor(cx-r-3);x<=cx+r+3;x++){const d=Math.hypot(x-cx,y-cy)+(n3(x/4,y/4)-.5)*rough;if(d<r)water(x,y)}};
 const river=(ax,ay,bx,by,w)=>{const pts=[];const L=Math.hypot(bx-ax,by-ay);const nx=-(by-ay)/L,ny=(bx-ax)/L;const ph=rnd()*9;for(let k=0;k<=L;k+=.5){const t=k/L;const wob=Math.sin(t*6.2+ph)*W*.05+(n2(t*5,ph)-.5)*W*.06;pts.push([ax+(bx-ax)*t+nx*wob,ay+(by-ay)*t+ny*wob])}
  for(const [px,py] of pts){const ww=w+(n3(px/6,py/6)-.5)*1.2;for(let y=Math.floor(py-ww);y<=py+ww;y++)for(let x=Math.floor(px-ww);x<=px+ww;x++)if(Math.hypot(x+.5-px,y+.5-py)<ww)water(x,y)}
  const fords=TT===4?2:Math.max(3,Math.round(L/20));for(let f=0;f<fords;f++){const t=(f+.5)/fords+(rnd()-.5)*.05;const p=pts[Math.floor(t*(pts.length-1))];for(let y=Math.floor(p[1]-w-3);y<=p[1]+w+3;y++)for(let x=Math.floor(p[0]-w-3);x<=p[0]+w+3;x++){if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(ter[i]===TT&&Math.hypot(x+.5-p[0],y+.5-p[1])<w+2.6)ter[i]=TT===1?2:0}}};const ridge=(ax,ay,bx,by,w)=>{TT=4;river(ax,ay,bx,by,w);TT=1};
 if(type==='rivers'){if(np<=2||rnd()<.5){const a=rnd()<.5;a?river(-2,W*(.3+rnd()*.4),W+2,W*(.3+rnd()*.4),2.2):river(W*(.3+rnd()*.4),-2,W*(.3+rnd()*.4),W+2,2.2)}else{river(-2,W*.5,W+2,W*.5,2);river(W*.5,-2,W*.5,W+2,2)}}
 else if(type==='lakes'){blobW(C,C,W*.15,6);for(let k=0;k<3;k++){const a=rnd()*6.28,r=W*.3;blobW(C+Math.cos(a)*r,C+Math.sin(a)*r,3+rnd()*2,3)}}
 else if(type==='coast'||type==='nordic'){const side=ri(4);const depth=W*(type==='nordic'?.14:.2);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=[x,y,W-1-x,H-1-y][side];const lim=depth+(n1(x/8,y/8)-.5)*W*.12+(type==='nordic'?Math.sin((side%2?x:y)/W*18)*W*.05:0);if(v<lim)ter[y*W+x]=1}
  if(type==='nordic')for(let k=0;k<3;k++)blobW(W*(.25+rnd()*.5),H*(.25+rnd()*.5),2.5+rnd()*2,3)}
 else if(type==='mediterranean'){blobW(C,C,W*.2,12);for(let k=0;k<2;k++)blobT(C+(rnd()-.5)*W*.12,C+(rnd()-.5)*W*.12,2+rnd()*2,2,0)}
 else if(type==='islands'||type==='fourcorners'){for(let y=0;y<H;y++)for(let x=0;x<W;x++)ter[y*W+x]=1;if(type==='fourcorners')for(const [fx,fy] of FC)blobT(W*fx,H*fy,W*.24,7,0)}
 else if(type==='marsh'){for(let k=0;k<Math.round(W*W/700);k++)blobT(W*(.06+rnd()*.88),H*(.06+rnd()*.88),1.5+rnd()*3.5,3,2);for(let k=0;k<Math.round(W*W/2200);k++)blobW(W*(.1+rnd()*.8),H*(.1+rnd()*.8),2+rnd()*2.5,3)}
 else if(type==='canyon'){for(let k=0;k<Math.round(W*W/500);k++)blobT(W*(.04+rnd()*.92),H*(.04+rnd()*.92),2.5+rnd()*4.5,6,4);for(let k=0;k<2;k++)blobW(W*(.25+rnd()*.5),H*(.25+rnd()*.5),2+rnd()*1.5,2)}
 else if(type==='alpine'){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-C,y-C)/(W*.5)+(n1(x/7,y/7)-.5)*.35;if(d>.93)ter[y*W+x]=4}for(let k=0;k<Math.round(W*W/2500);k++)blobT(W*(.12+rnd()*.76),H*(.12+rnd()*.76),1.5+rnd()*2,4,4);blobW(C,C,3+rnd()*2,3)}
 else if(type==='steppe'){for(let k=0;k<2;k++)blobW(W*(.2+rnd()*.6),H*(.2+rnd()*.6),2.5+rnd()*2,3)}
 else if(type==='desert'){for(let k=0;k<Math.round(W*W/2600);k++)blobW(W*(.12+rnd()*.76),H*(.12+rnd()*.76),2.2+rnd()*2.8,3)}
 else{const n=type==='highlands'?2:Math.round(W*W/3000);for(let k=0;k<n;k++)blobW(W*(.12+rnd()*.76),H*(.12+rnd()*.76),2.5+rnd()*2.5,3)}
 // start positions spread around the map, nudged onto dry land
 const starts=[];const off=rnd()*6.28;const rad=W*(type==='alpine'?.28:type==='mediterranean'?.36:np<=2?.34:.33);
 if(type==='fourcorners'){const ord=np===2?[0,1]:[0,2,1,3];for(let k=0;k<np;k++){const c=FC[ord[k]];starts.push([Math.round(W*c[0]-2),Math.round(H*c[1]-2)])}}
 else for(let k=0;k<np;k++){const a=off+k/np*Math.PI*2;let bx=C+Math.cos(a)*rad-2,by=C+Math.sin(a)*rad-2;let best=null,bs=1e9;
  for(let r=0;r<W*.3&&!best;r+=1)for(let j=0;j<24;j++){const aa=j/24*6.28;const x=Math.round(bx+Math.cos(aa)*r),y=Math.round(by+Math.sin(aa)*r);if(x<10||y<10||x>W-14||y>H-14)continue;let ok=true;
   for(let yy=y-7;yy<y+11&&ok;yy++)for(let xx=x-7;xx<x+11;xx++){if(xx<0||yy<0||xx>=W||yy>=H||ter[yy*W+xx]===1||ter[yy*W+xx]===4){ok=false;break}}
   if(ok&&starts.every(s=>Math.hypot(s[0]-x,s[1]-y)>W*.3)){const sc=r;if(sc<bs){bs=sc;best=[x,y]}}}
  if(!best){best=[Math.round(clamp(bx,10,W-14)),Math.round(clamp(by,10,H-14))];for(let yy=best[1]-6;yy<best[1]+10;yy++)for(let xx=best[0]-6;xx<best[0]+10;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H)ter[yy*W+xx]=0}
  starts.push(best)}
 if(type==='islands'){const r0=W*(np<=2?.2:np===3?.17:.15);for(const s of starts)blobT(s[0]+2,s[1]+2,r0,8,0);for(let k=0;k<starts.length&&starts.length>1;k++){const a=starts[k],b=starts[(k+1)%starts.length];if(starts.length===2&&k===1)break;const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<=L;t+=.5){const px=a[0]+2+(b[0]-a[0])*t/L,py=a[1]+2+(b[1]-a[1])*t/L+Math.sin(t/L*Math.PI)*W*.04;for(let y=Math.floor(py-2);y<=py+2;y++)for(let x=Math.floor(px-2);x<=px+2;x++)if(x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]===1&&Math.hypot(x+.5-px,y+.5-py)<2.2)ter[y*W+x]=2}}for(let k=0;k<Math.max(2,np);k++){const a=rnd()*6.28;blobT(C+Math.cos(a)*W*.08,C+Math.sin(a)*W*.08,3+rnd()*2,3,0)}}
 const nearStart=(x,y,r)=>starts.some(s=>Math.hypot(x-(s[0]+2),y-(s[1]+2))<r);

 {const amp={highlands:1.15,alpine:1.1,mountainpass:1,canyon:.95,mainland:.7,desert:.65,steppe:.6,fortress:.6,goldrush:.6,rivers:.55,lakes:.55,blackforest:.6,nordic:.6,coast:.45,mediterranean:.45,islands:.35,marsh:0}[type];const A=amp==null?.5:amp;const h1=makeNoise(seed+101),h2=makeNoise(seed+113);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||ter[i]===2||ter[i]===3){elevL[i]=0;continue}const v=h1(x/26+40,y/26+40)*.75+h2(x/10,y/10)*.25;elevL[i]=Math.max(0,Math.min(2,Math.floor((v-.42)*A*6.5)))}
  for(const s of starts){const L=elevL[(s[1]+2)*W+s[0]+2];for(let y=Math.max(0,s[1]-9);y<Math.min(H,s[1]+13);y++)for(let x=Math.max(0,s[0]-9);x<Math.min(W,s[0]+13);x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2&&ter[i]!==3&&Math.hypot(x-s[0]-2,y-s[1]-2)<11)elevL[i]=L}}
  if(type==='highlands'||type==='alpine'||type==='canyon'||type==='mountainpass'||type==='mainland'||type==='desert'){const cn=makeNoise(seed+127),lim=type==='mainland'||type==='desert'?.66:.56;
   for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(ter[i]!==0||!elevL[i])continue;let edge=false;for(let k=0;k<4;k++){const j=(y+DY[k])*W+x+DX[k];if(elevL[j]<elevL[i]&&ter[j]!==1)edge=true}
    if(!edge||cn(x/6,y/6)<lim)continue;if(starts.some(s=>Math.hypot(x-s[0]-2,y-s[1]-2)<14))continue;ter[i]=4;cliffM[i]=1;resT[i]=0;resA[i]=0;block[i]=0}}}
 if(type==='mountainpass'){const ang=starts.map(s=>Math.atan2(s[1]+2-C,s[0]+2-C)).sort((a,b)=>a-b);const mids=[];for(let k=0;k<ang.length;k++){let a=ang[k],b=k+1<ang.length?ang[k+1]:ang[0]+6.283;mids.push((a+b)/2)}
  if(np===2)mids.push(...mids.map(a=>a+.6));for(const a of mids)ridge(C+Math.cos(a)*W*.1,C+Math.sin(a)*W*.1,C+Math.cos(a)*W*.64,C+Math.sin(a)*W*.64,2.6);
  for(let k=0,g=0;k<Math.round(W*W/3000)&&g<400;g++){const x=W*(.08+rnd()*.84),y=H*(.08+rnd()*.84);if(nearStart(x,y,15))continue;blobT(x,y,1.5+rnd()*2.5,4,4);k++}
  for(const s of starts)for(let y=s[1]-9;y<s[1]+13;y++)for(let x=s[0]-9;x<s[0]+13;x++)if(x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]===4)ter[y*W+x]=0}
 const thr={highlands:.52,desert:.86,nordic:.57,blackforest:.42,steppe:.8,canyon:.9,alpine:.56,marsh:.6,islands:.58}[type]||.62;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||ter[i]===4)continue;const edge=Math.min(x,y,W-1-x,H-1-y);const v=n1(x/9,y/9)*.65+n2(x/3.5,y/3.5)*.35;
  if(edge<2||(edge<4&&v>.45)||(v>thr&&!nearStart(x,y,11)))setRes(x,y,1)}
 if(type==='desert'){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||resT[i])continue;let nw=false;for(let k=0;k<8&&!nw;k++){const xx=x+DX[k]*2,yy=y+DY[k]*2;if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1)nw=true}if(nw&&rnd()<.35&&!nearStart(x,y,9))setRes(x,y,1)}}
 const blob=(t,cx,cy,count,avoid=4.5)=>{const q=[[cx,cy]];let c=0,g=0;while(q.length&&c<count&&g++<500){const k=ri(q.length);const [x,y]=q.splice(k,1)[0];if(x<2||y<2||x>=W-2||y>=H-2)continue;const i=y*W+x;if(ter[i]===1||(resT[i]&&resT[i]!==1))continue;if(nearStart(x,y,avoid))continue;if(resT[i]===1)clearRes(i);if(setRes(x,y,t))c++;q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}return c};
 const around=(s,d)=>{for(let tries=0;tries<30;tries++){const a=rnd()*Math.PI*2;const x=Math.round(s[0]+2+Math.cos(a)*d),y=Math.round(s[1]+2+Math.sin(a)*d);if(x>3&&y>3&&x<W-4&&y<H-4&&ter[y*W+x]!==1&&ter[y*W+x]!==4)return[x,y]}return[s[0]+2,s[1]+2+d]};
 const herd=(type,x,y,n)=>{for(let k=0;k<n;k++){const ax=x+(rnd()-.5)*3,ay=y+(rnd()-.5)*3;if(passXY(Math.floor(ax),Math.floor(ay),-1,false))mkAnimal(type,ax,ay)}};
 const rich={desert:1.4,highlands:1.2,steppe:1.5,alpine:1.3,canyon:1.3}[type]||1;
 for(const s of starts){let q=around(s,14);blob(6,q[0],q[1],5)}if(W>=96){blob(6,W>>1,(H>>1)-4,6,6)}
 for(const s of starts){let p=around(s,7);blob(4,p[0],p[1],7);p=around(s,10);blob(2,p[0],p[1],7);p=around(s,17);blob(2,p[0],p[1],6,8);p=around(s,11);blob(3,p[0],p[1],6);p=around(s,18);blob(3,p[0],p[1],5,8);
  p=around(s,12);for(let k=0;k<40;k++){const x=p[0]+ri(9)-4,y=p[1]+ri(9)-4;if(x>1&&y>1&&x<W-2&&y<H-2&&!resT[y*W+x]&&!nearStart(x,y,8))setRes(x,y,1)}
  p=around(s,5.5);herd('sheep',p[0],p[1],4);p=around(s,14);herd(type==='desert'?'deer':'deer',p[0],p[1],5);p=around(s,16);herd('boar',p[0],p[1],1)}
 const area=W*H;const far=(x,y)=>!nearStart(x,y,16);
 const scatter=(n,f)=>{let k=0,g=0;while(k<n&&g++<n*40){const x=4+ri(W-8),y=4+ri(H-8);if(ter[y*W+x]===1||ter[y*W+x]===4||!far(x,y))continue;f(x,y);k++}};
 scatter(Math.round(area/1700*rich),(x,y)=>blob(2,x,y,4+ri(4)));scatter(Math.round(area/2100*rich),(x,y)=>blob(3,x,y,4+ri(3)));scatter(Math.round(area/3200),(x,y)=>blob(4,x,y,5+ri(3)));
 scatter(Math.round(area/1500),(x,y)=>herd(type==='nordic'?'deer':rnd()<.25?'sheep':'deer',x,y,3+ri(4)));scatter(Math.round(area/3800),(x,y)=>herd('boar',x,y,1+ri(2)));
 if(type==='steppe')scatter(Math.round(area/1200),(x,y)=>herd(rnd()<.5?'sheep':'deer',x,y,4+ri(4)));
 if(type==='goldrush'){blob(2,C,C,70,4);for(let k=0;k<4;k++){const a=rnd()*6.28;blob(2,Math.round(C+Math.cos(a)*7),Math.round(C+Math.sin(a)*7),18,4)}blob(3,Math.round(C+5),Math.round(C-6),14)}
 if(type==='alpine'||type==='canyon'||type==='mountainpass')scatter(Math.round(area/2600),(x,y)=>blob(3,x,y,5+ri(4)));
 if(type==='blackforest'||type==='mountainpass'||type==='canyon'||type==='alpine'||type==='highlands'||type==='mainland'||type==='desert'){const cut=(ax,ay,bx,by,w)=>{const L=Math.hypot(bx-ax,by-ay),ph=rnd()*9;for(let k=0;k<=L;k+=.5){const t=k/L;const wob=Math.sin(t*5+ph)*3;const px=ax+(bx-ax)*t-(by-ay)/L*wob,py=ay+(by-ay)*t+(bx-ax)/L*wob;for(let y=Math.floor(py-w);y<=py+w;y++)for(let x=Math.floor(px-w);x<=px+w;x++){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===4)ter[i]=0;if(resT[i]===1)clearRes(i)}}};
  for(const s of starts)cut(s[0]+2,s[1]+2,C,C,type==='blackforest'?1.6:1.3);for(let k=0;k<starts.length;k++){const a=starts[k],b=starts[(k+1)%starts.length];if(starts.length>1&&(type==='blackforest'||type==='alpine'))cut(a[0]+2,a[1]+2,b[0]+2,b[1]+2,1.2)}}
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(ter[i]!==1||rnd()>.03)continue;let ok=true,wn=0;for(let k=0;k<8;k++){const j=(y+DY[k])*W+x+DX[k];if(resT[j]===5)ok=false;if(ter[j]===1)wn++}if(ok&&wn>=6)setRes(x,y,5)}
 for(const s of starts){for(let y=s[1]-1;y<s[1]+5;y++)for(let x=s[0]-1;x<s[0]+5;x++)if(x>=0&&y>=0&&x<W&&y<H){const i=y*W+x;clearRes(i);ter[i]=0}}
 for(let i=0;i<N;i++){if(resT[i]===1){const h=((i*2654435761)>>>0);treeK[i]=S.biome==='desert'?6+h%3:S.biome==='snow'?9+h%3:h%6}
  if(ter[i]===0){const x=i%W,y=(i/W)|0;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1){ter[i]=3;break}}}}
 if(type==='fourcorners'){for(let i=0;i<N;i++)if(ter[i]===2)ter[i]=1;const used=starts.map(s=>[s[0]+2,s[1]+2]);
  for(const [fx,fy] of FC){const cx=W*fx,cy=H*fy;const tip=[Math.round(cx+(fx<.5?-1:1)*W*.07),Math.round(cy+(fy<.5?-1:1)*H*.07)];blob(2,tip[0],tip[1],8,0);blob(3,tip[0]+(fx<.5?3:-3),tip[1]-(fy<.5?-3:3),7,0);
   if(!used.some(u=>Math.hypot(u[0]-cx,u[1]-cy)<10)){const fs=[cx,cy-2];blob(4,Math.round(cx+3),Math.round(cy-3),7,0);blob(2,Math.round(cx-4),Math.round(cy+3),7,0);blob(3,Math.round(cx+4),Math.round(cy+4),6,0);herd('sheep',cx-3,cy-3,4);herd('deer',cx+5,cy-5,4)}}}
 animals=animals.filter(a=>{const i=(a.y|0)*W+(a.x|0);if(ter[i]===1||ter[i]===4||block[i]){ents.delete(a.id);return false}return true});
 return starts}
const BIOME={temp:{g:[102,140,50],gv:[42,38,18],dirt:[188,160,110],sand:[222,202,142]},desert:{g:[200,170,110],gv:[30,26,18],dirt:[176,140,90],sand:[214,190,130]},snow:{g:[222,228,236],gv:[18,16,14],dirt:[150,140,128],sand:[190,190,186]},steppe:{g:[166,164,78],gv:[40,34,16],dirt:[190,160,108],sand:[220,200,138]}};
function renderGround(seed){const S2=Math.max(10,Math.min(20,Math.floor(2304/W))),gw=W*S2;groundCv.width=gw;groundCv.height=gw;const g=groundCv.getContext('2d');const id=g.createImageData(gw,gw),d=id.data;
 const n1=makeNoise(seed+3),n2=makeNoise(seed+5),n3=makeNoise(seed+9);const r2=mulberry(seed+1);const bm=BIOME[S.biome];
 const dist=new Uint8Array(N).fill(9);for(let i=0;i<N;i++)if(ter[i]!==1)dist[i]=0;for(let pass=1;pass<=5;pass++)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(dist[i]!==9)continue;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&dist[yy*W+xx]===pass-1){dist[i]=pass;break}}}
 const tcs=blds.filter(b=>b.type==='tc').map(b=>[b.x+2,b.y+2]);dirtM=new Uint8Array(N);for(const c of tcs)for(let y=Math.max(0,c[1]-8);y<Math.min(H,c[1]+8);y++)for(let x=Math.max(0,c[0]-8);x<Math.min(W,c[0]+8);x++)if(Math.hypot(x+.5-c[0],y+.5-c[1])<6.6)dirtM[y*W+x]=1;
 const wA=new Float32Array(N),sA=new Float32Array(N);const dA=new Float32Array(N);for(let i=0;i<N;i++){wA[i]=ter[i]===1?1:0;sA[i]=ter[i]===3?1:0;dA[i]=ter[i]===1?Math.min(dist[i],6):0}
 const bil=(A,wx,wy)=>{const X=wx-.5,Y=wy-.5,xi=Math.floor(X),yi=Math.floor(Y),fx=X-xi,fy=Y-yi;const G=(xx,yy)=>A[clamp(yy,0,H-1)*W+clamp(xx,0,W-1)];return (G(xi,yi)*(1-fx)+G(xi+1,yi)*fx)*(1-fy)+(G(xi,yi+1)*(1-fx)+G(xi+1,yi+1)*fx)*fy};const sv0=(wx,wy)=>bil(sA,wx,wy);
 const fN=new Uint8Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let c=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(resT[(y+dy)*W+x+dx]===1)c++;fN[y*W+x]=c}
 for(let y=0;y<gw;y++)for(let x=0;x<gw;x++){const wx=x/S2,wy=y/S2;let v=n1(wx/7,wy/7)*.5+n2(wx/2,wy/2)*.27+n3(wx*1.3,wy*1.3)*.13+n3(wx*3.7+9,wy*3.7)*.1;v+=(r2()-.5)*.1;
  const ti=(wy|0)*W+(wx|0);let t=ter[ti];let r,gg,b;const wv=bil(wA,wx,wy)+(n3(wx*2.3,wy*2.3)-.5)*.38;let foam=0;
  if(t!==4&&!(t===2)){if(wv>.5&&t!==1){t=1}else if(wv<=.5&&t===1){t=3}}if(t===1&&wv<.6)foam=1-(wv-.5)/.1;
  if(t===1){const dd=Math.min(5,(ter[ti]===1?bil(dA,wx,wy):0)+(n2(wx*.8,wy*.8)-.5)*1.2);const deep=clamp(dd/4,0,1);if(S.biome==='snow'){r=70-deep*40;gg=120-deep*50;b=140-deep*30}else{r=60-deep*35;gg=140-deep*60;b=170-deep*30}const wv=Math.sin(wx*3+wy*2+n3(wx,wy)*6)*.5+.5;r+=wv*12;gg+=wv*12;b+=wv*10;if(dd<.9){r+=40*(1-dd);gg+=30*(1-dd);b+=10*(1-dd)}}
  else if(t===2){r=120+v*30;gg=150+v*30;b=150+v*20}
  else if(t===4){const rk=S.biome==='desert'?[150,84,56]:S.biome==='snow'?[128,128,134]:[112,108,100];r=rk[0]+v*40;gg=rk[1]+v*36;b=rk[2]+v*32}
  else{r=bm.g[0]+v*bm.gv[0];gg=bm.g[1]+v*bm.gv[1];b=bm.g[2]+v*bm.gv[2];if(S.biome==='temp'&&n3(wx/5,wy/5)>.7){r+=12;gg+=4}
   if(S.biome==='desert'){let near=false;const k0=(wy|0),k1=(wx|0);for(let yy=k0-3;yy<=k0+3&&!near;yy+=3)for(let xx=k1-3;xx<=k1+3;xx+=3)if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1)near=true;if(near){r=r*.5+60;gg=gg*.5+70;b=b*.5+25}}
   if(resT[ti]===1){r*=.72;gg*=.78;b*=.76}else if(fN[ti]){const k=1-fN[ti]*.035;r*=k;gg*=k;b*=k}
   {const xi=wx|0,yi=wy|0,fx=wx-xi,fy=wy-yi;let wd=9;if(yi>0&&ter[ti-W]===1)wd=Math.min(wd,fy);if(yi<H-1&&ter[ti+W]===1)wd=Math.min(wd,1-fy);if(xi>0&&ter[ti-1]===1)wd=Math.min(wd,fx);if(xi<W-1&&ter[ti+1]===1)wd=Math.min(wd,1-fx);if(wd<.42&&t!==4){const k=1-(.42-wd)/.42;const sd=bm.sand;r=r*k+(sd[0]*.78)*(1-k);gg=gg*k+(sd[1]*.76)*(1-k);b=b*k+(sd[2]*.74)*(1-k)}}
   if(t===3||ter[ti]===3||sv0(wx,wy)>.02){const f=t===3&&ter[ti]!==3?.85:clamp((bil(sA,wx,wy)+(n2(wx*1.7,wy*1.7)-.5)*.3-.3)/.35,0,.8);r=r*(1-f)+(bm.sand[0]+v*20)*f;gg=gg*(1-f)+(bm.sand[1]+v*18)*f;b=b*(1-f)+(bm.sand[2]+v*14)*f}
   let dirt=0;for(const c of tcs){const dd=Math.hypot(wx-c[0],wy-c[1]);dirt=Math.max(dirt,clamp((5.4+n2(wx,wy)*1.6-dd)/1.4,0,1))}
   if(dirt>0){r=r*(1-dirt)+(bm.dirt[0]+v*30)*dirt;gg=gg*(1-dirt)+(bm.dirt[1]+v*24)*dirt;b=b*(1-dirt)+(bm.dirt[2]+v*18)*dirt}}
  if(t!==1&&elevL){const xi=wx|0,yi=wy|0,fx=wx-xi,fy=wy-yi;const E=(xx,yy)=>{xx=clamp(xx,0,W-1);yy=clamp(yy,0,H-1);return elevL[yy*W+xx]};const e00=E(xi,yi),e10=E(xi+1,yi),e01=E(xi,yi+1),e11=E(xi+1,yi+1);
   const sm=(e00*(1-fx)+e10*fx)*(1-fy)+(e01*(1-fx)+e11*fx)*fy;const gx=E(xi+1,yi)-E(xi-1,yi),gy=E(xi,yi+1)-E(xi,yi-1);const lit=1+sm*.11-(gx+gy)*.1;r*=lit;gg*=lit;b*=lit;
   {const sx=sm+.5,f=sx-Math.floor(sx);if(sm>.15&&sm<1.85&&Math.abs(f-.5)<.09){const k=.74+Math.abs(f-.5)*1.6;r*=k;gg*=k;b*=k}else if(sm>.15&&Math.abs(f-.5)<.2){const k=1.06;r*=k;gg*=k;b*=k}}}
  if(t!==1&&typeof gtexAt==='function'&&SETS.gfx>0){const ti2=(wy|0)*W+(wx|0);const kk=S.biome==='snow'?'snow':t===3||S.biome==='desert'?'sand':dirtM&&dirtM[ti2]?'dirt':'grass';const m=1+(gtexAt(kk,wx,wy)-1)*.6;r*=m;gg*=m;b*=m}
  if(foam>0){const k=clamp(foam,0,1)*.55;r=r+(235-r)*k;gg=gg+(242-gg)*k;b=b+(245-b)*k}
  const o=(y*gw+x)*4;d[o]=r;d[o+1]=gg;d[o+2]=b;d[o+3]=255}
 g.putImageData(id,0,0);
 g.globalAlpha=.5;const tuft=S.biome==='desert'?['#b09050','#8a7a3a']:S.biome==='steppe'?['#c4b860','#7a7a30']:S.biome==='snow'?['#ffffff','#b8c4d0']:['#a3c460','#3f6a24'];
 const sh2=S.biome==='snow'?'rgba(90,110,130,.5)':'rgba(20,40,8,.55)';for(let k=0;k<W*W*2.4;k++){const x=r2()*gw,y=r2()*gw,ti=((y/S2)|0)*W+((x/S2)|0);if(resT[ti]||ter[ti]===1||ter[ti]===4||ter[ti]===3)continue;if(dirtM&&dirtM[ti]&&r2()<.85)continue;const hh=2+r2()*2.6,lean=(r2()-.5)*1.2;g.fillStyle=sh2;g.fillRect(x+.6,y+.4,1,hh*.6);g.fillStyle=tuft[k%2];g.beginPath();g.moveTo(x,y+hh);g.lineTo(x+lean,y);g.lineTo(x+1.2,y+hh);g.fill()}
 for(let k=0;k<W*W*.5;k++){const x=r2()*gw,y=r2()*gw,ti=((y/S2)|0)*W+((x/S2)|0);if(!(dirtM&&dirtM[ti])&&ter[ti]!==3)continue;if(ter[ti]===1)continue;const s=.7+r2()*1.3;g.fillStyle='rgba(60,45,30,.5)';g.fillRect(x+.5,y+.5,s,s*.7);g.fillStyle='rgba(225,210,180,.55)';g.fillRect(x,y,s,s*.7)}
 if(S.biome==='temp')for(let k=0;k<W*W*.03;k++){const x=r2()*gw,y=r2()*gw,ti=((y/S2)|0)*W+((x/S2)|0);if(resT[ti]||ter[ti]===1)continue;g.fillStyle=['#e8e2a0','#d9a0c8','#f4f0e6'][k%3];g.fillRect(x,y,1.4,1.4)}g.globalAlpha=1}

function fortressWalls(tc){const cx=tc.x+2,cy=tc.y+2,R=12,V=[];for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI*2;V.push([Math.round(cx+Math.cos(a)*R),Math.round(cy+Math.sin(a)*R)])}
 const seen=new Set(),tiles=[];for(let k=0;k<8;k++){for(const [x,y] of wallLine(V[k][0],V[k][1],V[(k+1)%8][0],V[(k+1)%8][1])){const key=y*W+x;if(!seen.has(key)){seen.add(key);tiles.push([x,y])}}}
 const gateAt=(x,y)=>(Math.abs(x-cx)<=1&&Math.abs(y-cy)>R-3)||(Math.abs(y-cy)<=1&&Math.abs(x-cx)>R-3);
 for(const [x,y] of tiles){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||occ[i])continue;if(resT[i]===1)clearRes(i);if(block[i])continue;
  if(animals.some(a=>(a.x|0)===x&&(a.y|0)===y))continue;  mkBld('wall',tc.o,x,y,true)}
 for(const [x,y] of V){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;const o=occ[i]&&ents.get(occ[i]);if(o&&o.type==='wall'){stampB(o,false);ents.delete(o.id);blds.splice(blds.indexOf(o),1)}if(!occ[i]&&!block[i]&&ter[i]!==1&&ter[i]!==4)mkBld('tower',tc.o,x,y,true)}
 /* one gatehouse a side: take the place of three wall pieces, as near the middle of the side as the ground allows */
 const isW=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return null;const e=occ[y*W+x]&&ents.get(occ[y*W+x]);return e&&e.type==='wall'&&e.o===tc.o?e:null};
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let done=false;for(const k of [0,1,-1,2,-2,3,-3]){for(let r=R-3;r<=R+1&&!done;r++){const mx=cx+dx*r+(dx?0:k),my=cy+dy*r+(dy?0:k);const ws=[-1,0,1].map(j=>isW(mx+(dx?0:j),my+(dy?0:j)));if(ws.some(w=>!w))continue;
   for(const e of ws){stampB(e,false);ents.delete(e.id);blds.splice(blds.indexOf(e),1)}mkBld(dx?'gatev':'gate',tc.o,dx?mx:mx-1,dy?my:my-1,true);done=true}if(done)break}}}

/* ---------- fog ---------- */
function computeFog(){if(S&&(S.spectate||(S.opts&&S.opts.nofog&&!S.hot))){vis.fill(1);explored.fill(1);return}if(S&&S.opts&&S.opts.reveal&&!S.hot)explored.fill(1);vis.fill(0);const mark=(cx,cy,r)=>{const r2=r*r+r;const x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(W-1,Math.ceil(cx+r)),y0=Math.max(0,Math.floor(cy-r)),y1=Math.min(H-1,Math.ceil(cy+r));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r2){const i=y*W+x;vis[i]=1;explored[i]=1}}};
 const nl=1-.2*nightF();for(const u of units)if(myTeam(u.o)&&!u.gar)mark(u.x,u.y,ud(u).los*nl*(S.wx&&S.wx.k==='fog'?.6:1));
 for(const b of blds)if(myTeam(b.o))mark(b.x+b.w/2,b.y+b.h/2,(v120Los(b)+Math.max(b.w,b.h)/2)*(S.wx&&S.wx.k==='fog'?.7:1));v120Fog(mark);
 for(const a of animals)if(a.o===0)mark(a.x,a.y,3);
 const d=fogImg.data;for(let i=0;i<N;i++){d[i*4+3]=vis[i]?0:explored[i]?118:255}fogCtx.putImageData(fogImg,0,0)}

/* ---------- AI ---------- */
const AIPERS={balanced:{n:'Balanced',w:1,g:1,s:1,v:1},rusher:{n:'Aggressive',w:.6,g:.8,s:.7,v:.85},boomer:{n:'Builder',w:1.35,g:1,s:1.3,v:1.25},turtle:{n:'Defender',w:1.45,g:1.15,s:1.2,v:1.05}};
function aiInit(p,diff){const pk=Object.keys(AIPERS);const pers=pk[Math.floor(Math.random()*pk.length)],q=AIPERS[pers];
 p.ai={diff,pers,t:0,nextWave:S.peace+Math.round([900,620,430,330][diff]*q.w),gap:Math.round([360,250,180,140][diff]*q.g),wave:Math.round([5,8,11,14][diff]*q.s),vilT:Math.round([22,34,46,55][diff]*q.v),bonus:[.85,1.05,1.3,1.6][diff],waves:new Set(),saving:false,target:-1,
  autoRep0:p.autoRep=true,nextRaid:diff?S.peace+[0,520,380,300][diff]*(pers==='rusher'?.7:pers==='turtle'?1.6:1)+Math.random()*90:1e9,raid:[],raidT:0,waveN:0,regroup:0}}
function aiSpot(o,type,cx,cy,r0,r1){const d=B[type];for(let r=r0;r<=r1;r++){const cand=[];const X=Math.round(cx),Y=Math.round(cy);for(let y=Y-r;y<=Y+r;y++)for(let x=X-r;x<=X+r;x++){if(Math.max(Math.abs(x-X),Math.abs(y-Y))!==r)continue;cand.push([x-(d.w>>1),y-(d.h>>1)])}
 for(let k=cand.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));const t=cand[k];cand[k]=cand[j];cand[j]=t}
 for(const [x,y] of cand)if(canPlace(type,x,y,o,!d.flat&&!d.water)&&!(d.water&&d.w>1&&seaSeals(x,y,d.w,d.h)))return[x,y]}return null}
function aiBuild(p,type,cx,cy,r0,r1){for(const [ph,from,to] of ERA_BLD)if(type===from&&p.phase>=ph)type=to;if(B[type].ph>p.phase)return false;const c=B[type].cost;if(!afford(p,c))return false;if(p.ai&&p.ai.saving&&!['house','farmstead','storehouse','field','tc','dock'].includes(type)){const np=PHASE_UP[p.phase],pc=np&&TECH[np].cost;if(pc&&R4.some(r=>(c[r]||0)>0&&p.res[r]-(c[r]||0)<(pc[r]||0)))return false}const s=aiSpot(p.i,type,cx,cy,r0,r1);if(!s)return false;
 const ws=units.filter(u=>u.o===p.i&&canBuild(u)&&!u.gar&&(!u.task||u.task.k!=='build')&&!p.ai.waves.has(u.id));if(!ws.length)return false;
 ws.sort((a,b)=>Math.hypot(a.x-s[0],a.y-s[1])-Math.hypot(b.x-s[0],b.y-s[1]));const v=ws.find(u=>ud(u).tag==='vil'&&(!u.task||u.task.k==='gather'&&u.task.rt!=='gold'))||ws[0];
 pay(p,c);const b=mkBld(type,p.i,s[0],s[1],false);const prev=v.task&&v.task.k!=='build'?v.task:null;if(prev&&prev.ph!=='ret')prev.ph=null;v.task={k:'build',id:b.id,q:[],prev};v.path=null;
 if(B[type].w>=3){const helper=ws.find(u=>u!==v&&ud(u).tag==='vil'&&Math.hypot(u.x-s[0],u.y-s[1])<14);if(helper){const pv=helper.task&&helper.task.k!=='build'?helper.task:null;helper.task={k:'build',id:b.id,q:[],prev:pv};helper.path=null}}return b}
function aiAssign(p,v,home,vils){const d=ud(v);
 const cnt={food:0,wood:0,gold:0,stone:0};for(const u of vils){const t=u.task;if(!t)continue;const tt=t.k==='build'&&t.prev?t.prev:t;if(tt.k==='gather')cnt[tt.rt==='fish'?'food':tt.rt]++;else if(tt.k==='field'||tt.k==='hunt')cnt.food++}
 const ratio=p.phase===0?{food:.47,wood:.43,gold:.05,stone:.05}:p.phase===1?{food:.38,wood:.37,gold:.17,stone:.08}:{food:.34,wood:.32,gold:.26,stone:.08};const R=p.res;
 /* saving for an age: lean the workers toward whatever the age still lacks */
 const np=p.phase>=2&&p.ai&&p.ai.saving&&PHASE_UP[p.phase],pc=np&&TECH[np].cost;let ratio2=ratio;if(pc){const sh={};let tot=0;for(const r of R4)tot+=sh[r]=Math.max(0,(pc[r]||0)-R[r]);if(tot>300){ratio2={};for(const r of R4)ratio2[r]=.45*ratio[r]+.55*sh[r]/tot}}
 const n=Math.max(1,vils.length),adj=r=>cnt[r]-ratio2[r]*n+(R[r]>900+(pc&&pc[r]||0)?3:0)-(R[r]<100?2:0);let order=R4.slice().sort((a,b)=>adj(a)-adj(b));
 if(d.tag!=='vil'){order=order.filter(r=>r!=='food');if(d.hunter){const a=nearestHunt(v,home.x,home.y,20);if(a){v.task={k:'hunt',id:a.id};return}return}}
 for(const r of order){if(r==='food'){const f=freeField(p.i,home.x,home.y);if(f&&f.built>=1){v.task={k:'field',id:f.id};return}
   const bi=nearestResFor(v,4,15,home.x,home.y);if(bi>=0){v.task={k:'gather',rt:'food',tx:bi%W,ty:(bi/W)|0};return}
   const a=nearestHunt(v,home.x,home.y,15);if(a){v.task={k:'hunt',id:a.id};return}
   if(f&&f.built<1){v.task={k:'build',id:f.id,q:[]};return}continue}
  const drops=blds.filter(b=>b.o===p.i&&b.built>=1&&b.type==='storehouse');let i=-1;
  for(const b of drops){const j=nearestResFor(v,RT[r],9,b.x+1,b.y+1);if(j>=0){i=j;break}}
  if(i<0)i=nearestResFor(v,RT[r],r==='wood'?24:30,home.x,home.y);if(i<0&&r!=='wood'&&p.phase>=3)i=nearestResFor(v,RT[r],52,home.x,home.y);
  if(i>=0){v.task={k:'gather',rt:r,tx:i%W,ty:(i/W)|0};return}}}
// Walkable regions: every tile a land unit could stand on right now (ice, floods, forests and ore piles counted;
// buildings and walls ignored, since those are what attackers go for) is numbered by the connected piece of land it belongs to; redone every 5 s of game time. Attack waves only
// pick targets on their own piece of land, so soldiers wait for a transport instead of being sent again and again at
// houses or boats across the water.
let landC=null,landCT=-99,landCFor=null;
function landComp(){if(landC&&landCFor===S&&landC.length===N&&S.t-landCT<5)return landC;landCFor=S;landCT=S.t;if(!landC||landC.length!==N)landC=new Int16Array(N);const c=landC;c.fill(0);let id=0;const st=[];
 const ic=typeof iceM!=='undefined'&&S.frozen&&iceM?iceM:null,fl=S.flood>S.t;const ok=i=>ter[i]!==4&&block[i]!==1&&((ter[i]!==1&&!(ter[i]===2&&fl))||(ic&&ic[i]));
 for(let s0=0;s0<N;s0++){if(c[s0]||!ok(s0))continue;id++;c[s0]=id;st.push(s0);while(st.length){const i=st.pop(),x=i%W;if(x>0&&!c[i-1]&&ok(i-1)){c[i-1]=id;st.push(i-1)}if(x<W-1&&!c[i+1]&&ok(i+1)){c[i+1]=id;st.push(i+1)}if(i>=W&&!c[i-W]&&ok(i-W)){c[i-W]=id;st.push(i-W)}if(i<N-W&&!c[i+W]&&ok(i+W)){c[i+W]=id;st.push(i+W)}}}return c}
function landAt(x,y){const c=landComp();x=clamp(x|0,0,W-1);y=clamp(y|0,0,H-1);return c[y*W+x]}
function aiNearestEnemyBld(p,home,lc){let best=null,bd=1e9;const c=lc?landComp():null;for(const b of blds){if(!isEnemy(p.i,b.o)||B[b.type].flat||(b.noR&&b.noR[p.i]>S.t))continue;if(c){const q=c[b.y*W+b.x];if(q&&q!==lc)continue}const d=Math.hypot(b.x-home.x,b.y-home.y)+(B[b.type].wall?25:0)+(b.type==='tc'||b.type==='castle'?-6:0);if(d<bd){bd=d;best=b}}return best}
function aiTick(p){const ai=p.ai,o=p.i;ai.t+=1;if(ai.vilT0==null)ai.vilT0=ai.vilT;/* the late ages cost far more: a bigger workforce */ai.vilT=ai.vilT0+Math.max(0,p.phase-5)*(3+ai.diff*2);if(!ai.raid)ai.raid=[];if(ai.nextRaid==null)ai.nextRaid=ai.t+400;if(ai.regroup==null)ai.regroup=0;if(ai.waveN==null)ai.waveN=0;if(!ai.pers)ai.pers="balanced";
 const my=units.filter(u=>u.o===o),vils=my.filter(u=>ud(u).tag==='vil'),army=my.filter(u=>isMil(u)&&ud(u).tag!=='shp'),cits=army.filter(u=>ud(u).cit&&!ai.waves.has(u.id));
 const mb=blds.filter(b=>b.o===o);const has=(t,done)=>mb.filter(b=>b.type===t&&(!done||b.built>=1));const pending=t=>mb.some(b=>b.type===t&&b.built<1);
 const tcs=has('tc',1);const anchor=tcs[0]||has('castle',1)[0]||mb.find(b=>!B[b.type].wall);
 const home=anchor?{x:anchor.x+anchor.w/2,y:anchor.y+anchor.h/2}:vils[0]?{x:vils[0].x,y:vils[0].y}:null;if(!home)return;
 const R=p.res;const nextPh=PHASE_UP[p.phase];const gatherers=vils.length+cits.length;let phT=p.phase>=3?Math.min([46,50,52,54,56,58][p.phase-3]||999,ai.vilT-1):Math.min([16,26,40][p.phase],ai.vilT-1);/* a full population of soldiers must not block the next age */if(p.pop>=(S.popMax||200)-8&&gatherers>=26)phT=Math.min(phT,gatherers);
 const phQ=nextPh&&inQueue(o,nextPh);ai.saving=!!nextPh&&!phQ&&gatherers>=phT-3;
 if(!tcs.length&&vils.length&&afford(p,B.tc.cost)&&!pending('tc'))aiBuild(p,'tc',home.x,home.y,0,10);
 /* the next age needs a number of buildings: put them up even while saving, or the age-up never comes */
 if(nextPh&&!phQ&&TECH[nextPh].need&&home&&ai.t%3===0&&gatherers>=phT-8){const have=phaseCount(p,TECH[nextPh].ph),bld=mb.filter(b=>b.built<1&&!B[b.type].wall&&!B[b.type].flat&&b.type!=='outpost'&&(p.phase===0||B[b.type].ph>=1)).length;
  if(have+bld<TECH[nextPh].need&&bld<2){const sv=ai.saving;ai.saving=false;const ft=p.phase<1?'house':['smith','market','temple','workshop'].find(t=>B[t].ph<=p.phase&&!has(t).length&&!pending(t)&&afford(p,B[t].cost))||'tower';aiBuild(p,ft,home.x,home.y,6,22);ai.saving=sv}}
 if(nextPh&&!phQ&&gatherers>=phT&&phaseReady(p,nextPh)&&tcs.length){const c=costOf(p,TECH[nextPh].cost,'t');if(afford(p,c)){pay(p,c);tcs[0].queue.push({t:nextPh,p:0})}}
 if(vils.length<ai.vilT)for(const tc of tcs){if(tc.queue.length<2&&!(phQ&&tc.queue.length)){const c=costOf(p,U.villager.cost,'u','villager');if(afford(p,c)&&!(ai.saving&&R.food<c.food+TECH[nextPh].cost.food*.5)){pay(p,c);tc.queue.push({u:'villager',p:0})}}}
 const queued=mb.reduce((a,b)=>a+b.queue.filter(q=>q.u).reduce((s,q)=>s+(q.n||1),0),0);const room=p.popCap-p.pop-queued;
 if(room<=5+(p.pop>40?5:0)&&p.popCap<S.popMax&&mb.filter(b=>b.type==='house'&&b.built<1).length<(p.pop>30?2:1))aiBuild(p,'house',home.x,home.y,4,15);
 if(gatherers>=4&&!pending('storehouse')){for(const r of ['wood','gold','stone']){if(r!=='wood'&&gatherers<(r==='gold'?10:13))continue;const ri2=nearestRes(RT[r],home.x,home.y,24,false,false);if(ri2<0)continue;const rx=ri2%W,ry=(ri2/W)|0;
  if(!mb.some(b=>B[b.type].drop&&B[b.type].drop.indexOf(r)>=0&&rectDist(rx+.5,ry+.5,b.x,b.y,b.w,b.h)<6)){if(aiBuild(p,'storehouse',rx,ry,1,5))break}}}
 if(gatherers>=5&&!pending('farmstead')&&!has('farmstead').length){const bi=nearestRes(4,home.x,home.y,14,false,false);if(bi>=0)aiBuild(p,'farmstead',bi%W,(bi/W)|0,1,4);else if(gatherers>=8)aiBuild(p,'farmstead',home.x,home.y,4,9)}
 const fields=has('field');const berries=nearestRes(4,home.x,home.y,14,false,false)>=0;const hunt=nearestHunt({o},home.x,home.y,14);const foodV=vils.filter(u=>u.task&&(u.task.k==='field'||u.task.k==='hunt'||u.task.rt==='food')).length;
 const fieldCap=fields.length*5;if(gatherers>=7&&!pending('field')&&fields.length<Math.ceil(ai.vilT*.5/5)+1&&(fieldCap<foodV-6||(!berries&&!hunt&&fieldCap<foodV+3))&&R.wood>=(ai.saving?100:150)){const fs=has('farmstead',1)[0];const near=fs&&fields.length>=2?{x:fs.x+1,y:fs.y+1}:home;aiBuild(p,'field',near.x,near.y,3,9)}
 /* where to put a dock: the nearest stretch of real water (not a pond) where one actually fits; looked for again every minute until found */
 {const un=has('dock').find(b=>b.built<.05);if(un){ai.dockSt=(ai.dockSt||0)+1;if(ai.dockSt>170){/* a foundation nobody has reached: give up on that spot */(ai.dockBad||(ai.dockBad=[])).push([un.x,un.y]);refund(p,B.dock.cost);kill(un,null,true);ai.dockWater=null;ai.dockT=0;ai.dockSt=0}}else ai.dockSt=0}
 if(!ai.dockWater&&!(ai.dockT>ai.t)){ai.dockT=ai.t+60;const hl=landAt(home.x,home.y);ai.dockWater=(()=>{const seen=new Map();const big=i0=>{if(seen.has(i0))return seen.get(i0);const q=[i0],vis=new Set([i0]);for(let h=0;h<q.length&&q.length<90;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<4;k++){const x=cx+DX[k],y=cy+DY[k];if(x<0||y<0||x>=W||y>=H)continue;const j=y*W+x;if(ter[j]===1&&!vis.has(j)){vis.add(j);q.push(j)}}}const ok=q.length>=(ai.overseas?90:40);for(const j of q)seen.set(j,ok);return ok};
   for(let r=4;r<=44;r++)for(let k=0;k<64;k++){const a=k/64*6.28;const x=Math.round(home.x+Math.cos(a)*r),y=Math.round(home.y+Math.sin(a)*r);if(x<0||y<0||x>=W-1||y>=H-1||ter[y*W+x]!==1)continue;if((ai.dockBad||[]).some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<7))continue;if(big(y*W+x)&&canPlace('dock',x,y,o,false)){/* a builder must be able to walk there from home */let ok=false;for(let yy=y-1;yy<=y+2&&!ok;yy++)for(let xx=x-1;xx<=x+2&&!ok;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]!==1&&landAt(xx+.5,yy+.5)===hl&&hl)ok=true;if(ok)return[x,y]}}return null})()}
 const wi=ai.dockWater;
 if(wi&&gatherers>=12&&!has('dock').length&&!pending('dock'))aiBuild(p,'dock',wi[0],wi[1],0,6);
 if(!peace())aiAirWing(p,my,home);
 const docks=has('dock',1);if(docks.length){const boats=my.filter(u=>u.type==='fishboat').length,gal=my.filter(u=>u.type==='galley'||u.type==='torpboat'||u.type==='fireship'||u.type==='carrack'||u.type==='shipline'||u.type==='ironclad'||u.type==='dreadnought'||u.type==='submarine'||u.type==='destroyer'||u.type==='carrier').length;const dk=docks[0];
  if(!dk.queue.length&&boats<(ai.diff?5:3)){const c=costOf(p,U.fishboat.cost,'u','fishboat');if(afford(p,c)&&room>0){pay(p,c);dk.queue.push({u:'fishboat',p:0})}}
  else if(!dk.queue.length&&p.phase>=1&&gal<ai.diff+1&&!ai.saving){let st=p.phase>=8&&Math.random()<.2&&!my.some(u=>u.type==='carrier')?'carrier':p.phase>=9&&Math.random()<.5?'destroyer':p.phase>=8&&Math.random()<.35?'submarine':p.phase>=7&&Math.random()<.3?'torpboat':p.phase>=7&&Math.random()<.6?'dreadnought':p.phase>=6&&Math.random()<.6?'ironclad':p.phase>=5&&Math.random()<.6?'shipline':p.phase>=4&&Math.random()<.6?'carrack':Math.random()<.35?'fireship':'galley';const tl=trainList(dk).filter(t=>U[t].atk>0);if(tl.length&&tl.indexOf(st)<0)st=tl[Math.floor(Math.random()*tl.length)];const c=costOf(p,U[st].cost,'u',st);if(afford(p,c)&&room>0&&unitOk(p,st,dk)){pay(p,c);dk.queue.push({u:st,p:0})}}}
 if(!ai.saving||R.wood>600){
  if(gatherers>=10&&!has('barracks').length)aiBuild(p,'barracks',home.x,home.y,6,14);
  if(gatherers>=14&&!has('range').length)aiBuild(p,'range',home.x,home.y,6,15);
  if(gatherers>=17&&!has('stable').length)aiBuild(p,'stable',home.x,home.y,6,15);
  if(ai.pers==='rusher'&&gatherers>=7&&!has('barracks').length)aiBuild(p,'barracks',home.x,home.y,6,14);
  if(ai.pers==='turtle'&&gatherers>=9&&has('sentry').length<2+ai.diff&&R.wood>150)aiBuild(p,'sentry',home.x+(Math.random()-.5)*16,home.y+(Math.random()-.5)*16,6,10);
  if(gatherers>=12&&has('sentry').length<ai.diff&&R.wood>250)aiBuild(p,'sentry',home.x+(Math.random()-.5)*14,home.y+(Math.random()-.5)*14,5,10);
  if(p.phase>=1){for(const [t,g] of [['smith',20],['temple',24],['market',26],['workshop',28]]){if(gatherers>=g&&!has(t).length&&!pending(t)){aiBuild(p,t,home.x,home.y,6,16);break}}
   if(ai.diff>0&&!has('castle').length&&!pending('castle')&&R.stone>=700)aiBuild(p,'castle',home.x,home.y,7,15);
   if(ai.pers==='turtle'&&has('tower').length<2+ai.diff*2&&R.stone>=250)aiBuild(p,'tower',home.x+(Math.random()-.5)*18,home.y+(Math.random()-.5)*18,6,12);
   if(ai.diff>=2&&has('tower').length<3&&R.stone>=300)aiBuild(p,'tower',home.x+(Math.random()-.5)*16,home.y+(Math.random()-.5)*16,5,11);
   if(has('barracks').length<2&&R.wood>700)aiBuild(p,'barracks',home.x,home.y,7,17)}
  if(p.phase>=7&&!pending('refinery')&&(!has('refinery').length||(has('refinery').length<3&&(p.res.oil||0)<60&&S.t-(p.ai.refT||0)>90))&&R.wood>=400&&R.stone>=400&&R.gold>=400){p.ai.refT=S.t;aiBuild(p,'refinery',home.x,home.y,7,18)}
  if(p.phase>=8&&!has('powerplant').length&&!pending('powerplant')&&R.stone>=600&&R.gold>=600)aiBuild(p,'powerplant',home.x,home.y,7,18);
  if(p.phase>=8&&has('airfield',1).length&&my.filter(u=>u.type==='transport').length<1&&ai.diff>=1&&R.gold>1400&&R.wood>500&&p.pop<p.popCap-6){const af=has('airfield',1).find(b=>!b.queue.length);const c=costOf(p,U.transport.cost,'u','transport');if(af&&afford(p,c)){pay(p,c);af.queue.push({u:'transport',p:0})}}
   if(p.phase>=7&&has('bunker').length<2+ai.diff&&!pending('bunker')&&R.stone>=350&&R.gold>=250)aiBuild(p,'bunker',home.x,home.y,4,11);
  if(p.phase>=9&&has('sam').length<1+ai.diff&&!pending('sam')&&R.stone>=350&&R.gold>=450)aiBuild(p,'sam',home.x,home.y,4,12);
  if(p.phase>=9&&ai.diff>=2&&!has('silo').length&&!pending('silo')&&R.stone>=550&&R.gold>=1100)aiBuild(p,'silo',home.x,home.y,5,14);
  if(p.phase>=8&&!has('radar').length&&!pending('radar')&&R.wood>=300&&R.stone>=250&&R.gold>=350)aiBuild(p,'radar',home.x,home.y,5,14);
  if(p.phase>=7&&!has('airfield').length&&!pending('airfield')&&R.wood>=450&&R.gold>=300)aiBuild(p,'airfield',home.x,home.y,7,18);
  if(p.phase>=6&&has('factory').length<1+ai.diff&&!pending('factory')&&R.wood>=500&&R.stone>=400&&R.gold>=300)aiBuild(p,'factory',home.x,home.y,7,18);
  if(p.phase>=4&&has('btower').length<1+ai.diff&&!pending('btower')&&R.stone>=320&&R.gold>=350)aiBuild(p,'btower',home.x+(Math.random()-.5)*16,home.y+(Math.random()-.5)*16,5,11);
  if(p.phase>=2&&ai.diff>=2&&S.wonderWin&&!has('wonder').length&&R.wood>1300&&R.stone>1200&&R.gold>1200)aiBuild(p,'wonder',home.x,home.y,6,30)
  /* a rival that never saves enough still enters the race in time: on Hard it commits to the wonder after a while whatever is in the treasury */
  if(p.phase>=2&&ai.diff>=2&&S.wonderWin&&!has('wonder').length&&ai.t>(S.mission&&S.mission.id==='space'?240:ai.diff>=3?1200:1500)){const c=B.wonder.cost;for(const r in c)if(p.res[r]<c[r])p.res[r]=c[r];aiBuild(p,'wonder',home.x,home.y,6,30)}}
 if(!ai.saving){for(const tid of ['loom','gather','axe','collar','stonem','goldm','treadmill','wheel','forge','fletch','scale','saw','plow','goldm2','nets','masonry','iron','bodkin','chain','barding','herbal','conscript','architecture','ladders','shipwright','caravan','blast','plate','bracer','crop','twoman','deepmine','hoardings','royal','banking','spikes','boil','murder','t_pike','t_maa','t_earcher','t_lightcav','t_long','t_cavalier','t_eliteuu','t_halberd','t_paladin','corned','matchlock','printing','bastion','carto','t_musket','flintlock','drill','enclosure','jointstock','t_rifle','t_artillery','rifling','steam','railways','reaper','hospitals','t_infantry','t_mg','t_howitzer','smokeless','trenches','concrete','assembly','fertilizer','t_assault','t_mtank','t_fighter','massprod','tractors','penicillin','t_modinf','t_mbt','t_jet','t_spg','t_rocket','guided','composite','nuclear','greenrev','computers','t_ifv','grid']){
  const t=TECH[tid];if(!techOk(p,tid))continue;if((tid==='loom'||tid==='treadmill')&&gatherers<12)continue;const bt=Object.keys(B).find(k=>B[k].tech&&B[k].tech.indexOf(tid)>=0);
  const b=has(bt,1).find(x=>!x.queue.length);if(!b)continue;const c=costOf(p,t.cost,'t');if(R4.every(r=>(R[r]||0)>=(c[r]||0)*1.3)){pay(p,c);b.queue.push({t:tid,p:0});break}}}
 if(!ai.saving||army.length<6||R.food>1000){const prod=mb.filter(b=>b.built>=1&&B[b.type].train&&b.type!=='corral'&&b.type!=='dock'&&b.type!=='market'&&b.type!=='temple'&&b.type!=='station'&&b.queue.length<1);let rm=room;
  for(const b of prod){if(rm<=0)break;if(b.type==='airfield'&&my.filter(u=>ud(u).air&&u.type!=='transport').length>=3+ai.diff*2)continue;let opts=trainList(b).filter(t=>unitOk(p,t,b)&&t!=='villager'&&!(b.type==='airfield'&&t==='transport'));if(!opts.length)continue;
   let pick=aiCounterPick(p,opts,b)||opts[Math.floor(Math.random()*opts.length)];if(b.type==='tc'){if(vils.length<ai.vilT*.6)continue;pick=p.phase>=5?(opts.find(t=>t!=='wagon')||pick):Math.random()<.5?'spear':'archer'}
   if((pick==='commando'||pick==='sniper'||pick==='bazooka'||pick==='aagun'||pick==='engineer')&&my.filter(u=>u.type===pick).length>=3+ai.diff*2){const alt=opts.filter(t=>t!==pick&&t!=='spy');if(!alt.length)continue;pick=alt[Math.floor(Math.random()*alt.length)]}
   if(b.type==='workshop'&&army.filter(u=>ud(u).tag==='sie'&&u.type!=='tank'&&u.type!=='mtank'&&u.type!=='mbt').length>=3)continue;if(b.type==='castle'){const h=opts.find(t=>isHero(t));pick=h&&Math.random()<.4?h:opts.find(t=>U[t].uu)||pick}
   const n=b.type==='airfield'?1:ai.diff>0&&U[pick].tag!=='sie'&&!isHero(pick)&&rm>=5&&R.food>600?5:1;/* aircraft are bought one at a time: five at once was never affordable */const c0=costOf(p,U[pick].cost,'u',pick);const c={};for(const r in c0)c[r]=c0[r]*n;if(afford(p,c)&&!(ai.saving&&army.length>=6&&nextPh&&R4.some(r=>(c[r]||0)>0&&R[r]-c[r]<(TECH[nextPh].cost[r]||0)))){pay(p,c);b.queue.push({u:pick,p:0,n});rm-=n}}}
 /* saving for the next age with a market: sell what is spare for the gold (and buy the stone) the age needs */
 if(ai.saving&&nextPh&&ai.t%2===0&&has('market',1)[0]){const c=TECH[nextPh].cost,sh=r=>(c[r]||0)-R[r];
  if(sh('gold')>0||sh('stone')>0){for(let n=0;n<3;n++){const s=['wood','food','stone'].filter(r=>R[r]>(c[r]||0)+400&&(p.barter[r]>26||R[r]>(c[r]||0)+2500)).sort((a,b)=>(R[b]-(c[b]||0))-(R[a]-(c[a]||0)))[0];if(!s)break;barter(p,s,false)}
   if(sh('stone')>0&&sh('gold')<-p.barter.stone*1.3)barter(p,'stone',true)}}
 /* and move workers off what the age already has plenty of */
 if(ai.saving&&nextPh&&p.phase>=2&&ai.t%12===6){const c=TECH[nextPh].cost,short=R4.filter(r=>(c[r]||0)-R[r]>300),spare=R4.filter(r=>R[r]>(c[r]||0)+(r==='wood'?700:400)).sort((a,b)=>(R[b]-(c[b]||0))-(R[a]-(c[a]||0)))[0];
  if(short.length&&spare){let k=0;for(const v of vils){if(k>=3)break;const t=v.task;if(t&&((t.k==='gather'&&(t.rt===spare||(spare==='food'&&t.rt==='fish'&&!v.nav)))||(spare==='food'&&(t.k==='hunt'||t.k==='field')))&&t.ph!=='ret'){v.task=null;v.path=null;k++}}}}
 if(ai.t%12===0){const rich=R4.filter(r=>r!=='gold'&&R[r]>1400).sort((a,b)=>R[b]-R[a])[0],poor=R4.filter(r=>r!=='gold'&&R[r]<150)[0];const mk=has('market',1)[0];if(mk){if(rich)barter(p,rich,false);if(poor&&R.gold>500)barter(p,poor,true)}
  const rr=R4.filter(r=>R[r]>1000).sort((a,b)=>R[b]-R[a])[0],pr=R4.filter(r=>R[r]<150)[0];if(rr&&pr){let k=0;for(const v of vils){if(k>=2)break;const t=v.task;if(t&&((t.k==='gather'&&t.rt===rr)||(rr==='food'&&(t.k==='field'||t.k==='hunt')))&&t.ph!=='ret'){v.task=null;v.path=null;k++}}}}
 let threat=null,td=19;for(const e of units){if(!isEnemy(o,e.o)||e.gar||!isMil(e))continue;const d=Math.hypot(e.x-home.x,e.y-home.y);if(d<td){td=d;threat=e}}
 for(const b of mb)if(b.capT&&S.t-b.capT<2){let bd2=9;for(const e of units){if(!isEnemy(o,e.o)||e.gar)continue;const d=rectDist(e.x,e.y,b.x,b.y,b.w,b.h);if(d<bd2){bd2=d;threat=e;td=0}}}
 if(threat&&!peace()){for(const u of army){if(u.gar||(ai.waves.has(u.id)&&td>8))continue;if(!canHitTarget(u,threat)||(threat.noR&&threat.noR[o]>S.t&&!(uRng(u)&&edist(u,threat)<=uRng(u)+1)))continue;if(u.task&&u.task.k==='atk'&&u.task.id===threat.id)continue;if(!u.task||u.task.auto||u.task.k==='move'||u.task.k==='gather'||u.task.k==='hunt'){if(u.task&&u.task.k==='gather')u.carry=0;u.task={k:'atk',id:threat.id,auto:1,def:1}}}}
 if(ai.diff>0&&threat&&!p.bell&&units.filter(e=>isEnemy(o,e.o)&&isMil(e)&&Math.hypot(e.x-home.x,e.y-home.y)<12).length>=6&&tcs.length)ringBell(o,true);
 if(p.bell&&(!threat||td>16))ringBell(o,false);
 const all=[...vils,...cits];for(const v of all)if(!v.task&&!v.gar&&!ai.waves.has(v.id))aiAssign(p,v,home,all);
 for(const bt of my.filter(u=>u.type==='fishboat'&&!u.task)){const i=nearestResFor(bt,5,30);if(i>=0)bt.task={k:'gather',rt:'fish',tx:i%W,ty:(i/W)|0}}
 for(const g of my.filter(u=>u.type==='galley'&&!u.task)){const e=nearestEnemy(g,25,true);if(e&&!(e.noR&&e.noR[o]>S.t))g.task={k:'atk',id:e.id,auto:1,def:1}}
 for(const id of [...ai.waves])if(!ents.has(id))ai.waves.delete(id);
 aiFort(p,ai,home,mb,army,R);aiTrade(p,ai,home,mb,my,R,room);aiStation(p,ai,mb,R);aiCoast(p,ai,mb);aiBridge(p,ai,home,my);aiMissile(p,ai);aiRaid(p,army,home);aiRetreat(p,home);aiBreach(p);aiMode(p,army,home);if(p.i&&myTeam(p.i))aiAlly(p,army,home);
 if(!peace()&&ai.t>=ai.nextWave&&army.length>=ai.wave&&ai.t>=ai.regroup){ai.nextWave=ai.t+ai.gap;ai.wave+=3;ai.waveN=0;let k=0;for(const u of army){if(ud(u).cit&&k>=army.length*.7)continue;if(ai.raid.includes(u.id)||u.gar||(u.hillG&&S.hill&&S.hill.o===p.i)||(u.task&&u.task.k==='gar'))continue;ai.waves.add(u.id);ai.waveN++;k++;if(u.task&&u.task.k==='gather')u.carry=0;u.task=null}}
 for(const id of ai.waves){const u=ents.get(id);if(!u||u.gar||u.noWave>S.t)continue;if(u.task&&(u.task.k==='atk'||u.task.k==='board'||u.task.k==='dock'))continue;const lc=u.nav?0:landAt(u.x,u.y);const t=aiNearestEnemyBld(p,{x:u.x,y:u.y},lc);if(t)u.task={k:'atk',id:t.id,wave:1,dmg:ud(u).tag==='sie'?1:0};else{let e=null;if(!lc)e=nearestEnemy(u,999,false);else if(!peace()){let bd=1e9;for(const v of units){if(v.gar||v.dead||v.nav||!isEnemy(u.o,v.o)||landAt(v.x,v.y)!==lc||(v.noR&&v.noR[u.o]>S.t)||(v.type==='spy'&&!(v.exposed>S.t))||!canHitTarget(u,v))continue;const d=Math.hypot(v.x-u.x,v.y-u.y);if(d<bd){bd=d;e=v}}}if(e)u.task={k:'atk',id:e.id,wave:1}}}}

/* ---------- placement ---------- */
function swapWall(type,x,y,o){if(!B[type].gate||x<0||y<0||x>=W||y>=H)return null;const w=ents.get(occ[y*W+x]);if(!w||w.k!=='b'||w.o!==o||w.built<1)return null;const wood=!!B[type].wood;if(wood?w.type!=='palisade':(w.type!=='wall'&&w.type!=='palisade'))return null;return w}
function canPlace(type,x,y,o,margin){const d=B[type];if(x<0||y<0||x+d.w>W||y+d.h>H)return false;if(type==='airfield'&&o===0&&!airGround(x,y))return false;if(!v120Place(type,x,y,o))return false;let landN=0;
 for(let yy=y;yy<y+d.h;yy++)for(let xx=x;xx<x+d.w;xx++){const i=yy*W+xx;if(d.gate&&swapWall(type,xx,yy,o))continue;if(block[i]||occ[i])return false;if(stripM&&stripM[i]&&!d.road)return false;if(d.water?ter[i]!==1:(ter[i]===1&&!(d.road&&bridgeOk(xx,yy))&&!(seaWallT(type)&&!(P[o]&&P[o].ai)&&seaOk(xx,yy)&&(!seaTowerT(type)||seaTowerOk(xx,yy,o)))))return false;if(ter[i]===4)return false;if(o===0&&!explored[i])return false;if(!d.any&&o!==0&&terr[i]!==o+1)return false}
 if(d.water){for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;const i=yy*W+xx;if(ter[i]!==1&&!block[i])landN++}if(!landN&&!d.deepok)return false}
 if(margin){for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)return false;if(yy>=y&&yy<y+d.h&&xx>=x&&xx<x+d.w)continue;const i=yy*W+xx;if(block[i]>=2)return false;if(occ[i]&&!B[ents.get(occ[i]).type].flat)return false}}
 for(const u of units)if(u.o!==o&&!u.gar&&u.x>x&&u.x<x+d.w&&u.y>y&&u.y<y+d.h)return false;
 return true}
function wallLine(ax,ay,bx,by){const out=[[ax,ay]];let x=ax,y=ay;const dx=Math.abs(bx-ax),dy=-Math.abs(by-ay),sx=Math.sign(bx-ax),sy=Math.sign(by-ay);let err=dx+dy,n=0;
 while((x!==bx||y!==by)&&n++<300){const e2=2*err;let mx=false,my=false;if(e2>=dy){err+=dy;mx=true}if(e2<=dx){err+=dx;my=true}if(mx&&my)out.push([x+sx,y]);if(mx)x+=sx;if(my)y+=sy;out.push([x,y])}
 return out}
function selWorkers(){return sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0&&canBuild(u))}
function assignBuild(ws,ids){if(!ids.length)return;for(const v of ws){if(v.task&&v.task.k==='build'&&ents.has(v.task.id)){const q=v.task.q||(v.task.q=[]);for(const id of ids)if(id!==v.task.id&&!q.includes(id))q.push(id);continue}const prev=v.task&&(v.task.k==='gather'||v.task.k==='field'||v.task.k==='hunt')?v.task:null;if(prev&&prev.ph!=='ret')prev.ph=null;
 let best=ids[0],bd=1e9;for(const id of ids){const e=ents.get(id);const d=rectDist(v.x,v.y,e.x,e.y,e.w,e.h);if(d<bd){bd=d;best=id}}
 v.task={k:'build',id:best,q:ids.filter(i=>i!==best),prev};v.path=null}}
function placeWhy(type,x,y){const d=B[type];if(!v120Place(type,x,y,0))return v120Why(type,x,y);if(type==='airfield'&&!airGround(x,y))return 'the air base needs open, flat ground in front of the hangars for its apron and two runways (the outlined strip). Clear trees and buildings out of it';for(let yy=y;yy<y+d.h;yy++)for(let xx=x;xx<x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)return'off the map';const i=yy*W+xx;if(!explored[i])return'unexplored ground';if(d.water&&ter[i]!==1)return'docks go on water next to the shore';if(!d.water&&ter[i]===1)return seaTowerT(type)?(seaTowerOk(xx,yy,0)?'too far out: sea walls reach 8 tiles from land':'in water a tower must stand beside a wall or gate'):seaWallT(type)?'too far out: sea walls reach 8 tiles from land':'water';if(ter[i]===4)return'rocky mountain';if(stripM&&stripM[i])return'the landing strip must stay clear';if(block[i]||occ[i])return'something is in the way';}return'something is in the way'}
/* keep placing: with the toggle on (or Shift held on a keyboard) the same building stays in hand after each one is placed */
let placeMore=false;function placeAgain(type){lastSig='';if(!(placeMore||(typeof keys!=='undefined'&&keys.has('shift'))))return null;if(!afford(P[0],B[type].cost)){toast('Out of '+Object.keys(B[type].cost).find(r=>P[0].res[r]<B[type].cost[r])+' for another '+B[type].n+'.','bad');return null}return {type,tx:null,ty:null,ax:null,ay:null,again:1}}
function confirmPlace(){if(!placing||placing.tx==null)return;const p=P[0],d=B[placing.type];const ws=selWorkers();
 if(wallDrag(d)||d.road){if(placing.ax==null){placing.ax=placing.tx;placing.ay=placing.ty}
  const tiles=wallLine(placing.ax,placing.ay,placing.tx,placing.ty);const ids=[];
  for(const [x,y] of tiles){if(!canPlace(placing.type,x,y,0,false))continue;const d={cost:seaCost(placing.type,x,y),road:B[placing.type].road};if(!afford(p,d.cost)){toast('Not enough '+Object.keys(d.cost)[0]+' for the whole '+(d.road?'road':'wall'),'bad');break}pay(p,d.cost);const sw=swapWall(placing.type,x,y,0);if(sw)kill(sw,0,true);ids.push(mkBld(placing.type,0,x,y,false).id)}
  if(!ids.length){toast("Can't build there",'bad');placing.ax=placing.ay=null;lastSig='';return}assignBuild(ws,ids);placing=placeAgain(placing.type);panelDirty=true;return}
 if(!canPlace(placing.type,placing.tx,placing.ty,0,false)){toast("Can't build there: "+placeWhy(placing.type,placing.tx,placing.ty),'bad');return}
 const sc=seaCost(placing.type,placing.tx,placing.ty);if(!afford(p,sc)){if(planAdd(placing.type,placing.tx,placing.ty)){placing=placeAgain(placing.type);panelDirty=true;lastSig=''}return}
 pay(p,sc);if(d.gate)for(let yy=placing.ty;yy<placing.ty+d.h;yy++)for(let xx=placing.tx;xx<placing.tx+d.w;xx++){const sw=swapWall(placing.type,xx,yy,0);if(sw)kill(sw,0,true)}
 const b=mkBld(placing.type,0,placing.tx,placing.ty,false);assignBuild(ws,[b.id]);
 fx.push({k:'ring',x:b.x+b.w/2,y:b.y+b.h/2,t:0,life:.6,c:'#7fe06a'});placing=placeAgain(placing.type);panelDirty=true}

/* raids on villagers, retreats when a wave is beaten, and breaching walls */
function aiRaid(p,army,home){const ai=p.ai;ai.raid=ai.raid.filter(id=>ents.has(id));
 if(!ai.raid.length&&!peace()&&ai.t>=ai.nextRaid){ai.nextRaid=ai.t+[0,300,200,150][ai.diff]*(ai.pers==='rusher'?.7:1)+Math.random()*80;
  const fast=army.filter(u=>!ai.waves.has(u.id)&&!ud(u).cit&&ud(u).tag!=='sie'&&!u.gar&&(ud(u).tag==='cav'||uRng(u)>0)).sort((a,b)=>uSpd(b)-uSpd(a)).slice(0,3+ai.diff);
  if(fast.length>=3){let best=null,bs=-1;for(const v of units){if(!isEnemy(p.i,v.o)||ud(v).tag!=='vil'||v.gar)continue;let dt=1e9;for(const b of blds)if(b.o===v.o&&(b.type==='tc'||b.type==='castle'||b.type==='tower'))dt=Math.min(dt,Math.hypot(b.x-v.x,b.y-v.y));
    const sc=Math.min(dt,25)-Math.hypot(v.x-home.x,v.y-home.y)*.15;if(sc>bs){bs=sc;best=v}}
   if(best){ai.raid=fast.map(u=>u.id);ai.raidT=ai.t;for(const u of fast){u.task={k:'atk',id:best.id,raid:1};u.path=null}}}}
 if(!ai.raid.length)return;const rs=ai.raid.map(id=>ents.get(id));let avgHp=0;for(const u of rs)avgHp+=u.hp/uMaxHp(u);avgHp/=rs.length;
 const over=ai.t-ai.raidT>75||avgHp<.45;for(const u of rs){if(over){if(!u.task||u.task.k!=='move'){u.task={k:'move',x:home.x+(Math.random()-.5)*4,y:home.y+(Math.random()-.5)*4};u.path=null}continue}
  if(!u.task||u.task.k!=='atk'){let tv=null,td=14;for(const v of units){if(!isEnemy(p.i,v.o)||v.gar||ud(v).tag!=='vil')continue;const d=Math.hypot(v.x-u.x,v.y-u.y);if(d<td){td=d;tv=v}}if(tv){u.task={k:'atk',id:tv.id,raid:1};u.path=null}}}
 if(over&&rs.every(u=>Math.hypot(u.x-home.x,u.y-home.y)<6||!u.task))ai.raid=[]}
function aiRetreat(p,home){const ai=p.ai;if(!ai.waves.size||ai.waveN<6)return;const ws=[...ai.waves].map(id=>ents.get(id)).filter(Boolean);
 if(ws.length>=ai.waveN*.35)return;let cx=0,cy=0;for(const u of ws){cx+=u.x;cy+=u.y}cx/=ws.length;cy/=ws.length;let foe=0;for(const e of units)if(isEnemy(p.i,e.o)&&isMil(e)&&!e.gar&&Math.hypot(e.x-cx,e.y-cy)<10)foe++;
 if(foe<ws.length*1.5)return;for(const u of ws){u.task={k:'move',x:home.x+(Math.random()-.5)*5,y:home.y+(Math.random()-.5)*5};u.path=null}ai.waves.clear();ai.waveN=0;ai.regroup=ai.t+90}
function aiBreach(p){const ai=p.ai;if(!ai.waves.size||ai.t%3)return;for(const id of ai.waves){const u=ents.get(id);if(!u||!u.task||u.task.k!=='atk'||!u.partial||u.noWave>S.t)continue;const cur=ents.get(u.task.id);if(cur&&cur.k==='b'&&B[cur.type].wall)continue;
 let wb=null,wd=14;for(const b of blds){if(!isEnemy(p.i,b.o)||!B[b.type].wall||(b.noR&&b.noR[p.i]>S.t))continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h)+(B[b.type].gate?-3:0);if(d<wd){wd=d;wb=b}}if(wb){u.task={k:'atk',id:wb.id,wave:1,breach:1};u.path=null}}}

/* the computer's air wing: aircraft wait parked at the field, scramble when the town is threatened, and otherwise fly
   out together (three or more, or alongside an army that is already fighting) instead of trickling off one by one */
function aiAirWing(p,my,home){const ai=p.ai,ready=my.filter(u=>u.air&&u.type!=='transport'&&!u.task&&!u.gar&&!u.rtb&&!(u.fl&&u.fl.st!=='park')&&!(AIRFUEL[u.type]&&u.fuel!=null&&u.fuel<AIRFUEL[u.type]*.5&&u.gnd));if(!ready.length)return;
 const near=(u,x,y,r)=>{let best=null,bd=r;for(const e of units){if(!isEnemy(p.i,e.o)||e.gar||camoOn(e)||!canHitTarget(u,e))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;best=e}}return best};
 const hx=home.x+(home.w||0)/2,hy=home.y+(home.h||0)/2;
 /* scramble: raiders near the town */const raid=near(ready[0],hx,hy,15);
 if(raid){for(const u of ready){const e=near(u,hx,hy,15)||raid;if(canHitTarget(u,e))u.task={k:'atk',id:e.id};else{const b=nearestEnemyBld(u,999);if(b&&u.type==='bomber'&&Math.hypot(b.x-hx,b.y-hy)<15)u.task={k:'atk',id:b.id}}}return}
 /* support an army that is in a fight */let front=null;for(const id of ai.waves){const w=ents.get(id);if(w&&!w.gar&&w.task&&w.task.k==='atk'){const t=ents.get(w.task.id);if(t&&isEnemy(p.i,t.o)){front=t;break}}}
 const all=my.filter(u=>u.air&&u.type!=='transport').length;
 if(!front&&ready.length<Math.min(3,Math.max(1,all))){return}
 if(!front&&(ai.airT||0)>ai.t)return;ai.airT=ai.t+25;
 const fx0=front?(front.k==='b'?front.x+front.w/2:front.x):hx,fy0=front?(front.k==='b'?front.y+front.h/2:front.y):hy;
 for(const u of ready){let e=null;if(u.type==='bomber'){e=front&&front.k==='b'?front:null;if(!e){let bd=1e9;for(const b of blds){if(!isEnemy(p.i,b.o)||B[b.type].flat||B[b.type].wall)continue;const d=Math.hypot(b.x-fx0,b.y-fy0);if(d<bd){bd=d;e=b}}}}
  else e=near(u,fx0,fy0,front?14:999)||(front&&canHitTarget(u,front)?front:null)||near(u,fx0,fy0,999);
  if(!e)e=nearestEnemyBld(u,999);if(e)u.task={k:'atk',id:e.id}}}

/* ---------- neutral villages, mercenary camps, wolves, fires and wells ---------- */
const MERC_POOL=[['landsknecht',3,180],['xbow',4,140],['jinete',3,170],['mangudai',2,150],['highlander',3,160],['janissary',3,190],['berserker',3,170],['hussar',2,180]];
function placeSites(starts){S.sites=[];S.sid=1;const far=(x,y,d)=>starts.every(s=>Math.hypot(s[0]+2-x,s[1]+2-y)>=d)&&S.sites.every(s=>Math.hypot(s.x+2-x,s.y+2-y)>=14);
 const clear=(x,y)=>{for(let j=y-1;j<y+5;j++)for(let i=x-1;i<x+5;i++){if(i<2||j<2||i>=W-2||j>=H-2)return false;const k=j*W+i;if(ter[k]!==0&&ter[k]!==3||resT[k]||block[k]||cliffM[k])return false}return true};
 const want=[];const nv=2+Math.floor(W/64),nm=W>=128?2:1;for(let k=0;k<nv;k++)want.push('village');for(let k=0;k<nm;k++)want.push('merc');
 for(const kind of want){for(let g=0;g<600;g++){const x=4+Math.floor(Math.random()*(W-10)),y=4+Math.floor(Math.random()*(H-10));if(!far(x,y,g<400?20:15)||!clear(x,y))continue;
  const s={id:S.sid++,kind,x,y,w:4,h:4,o:-1,cp:0,cby:-1};if(kind==='merc'){const pool=MERC_POOL.slice().sort(()=>Math.random()-.5).slice(0,3);s.offers=pool.map(([t,n,g])=>({t,n,g,stock:2}));s.refill=0}S.sites.push(s);break}}
 stampSites();
 const packs=Math.round(W/40);for(let k=0;k<packs;k++){for(let g=0;g<300;g++){const x=4+Math.random()*(W-8),y=4+Math.random()*(H-8);const i=(y|0)*W+(x|0);if(ter[i]!==0||block[i]||!far(x,y,24))continue;const n=2+(Math.random()<.5?1:0);for(let j=0;j<n;j++)mkAnimal('wolf',x+Math.random()*1.5,y+Math.random()*1.5);break}}}
let siteStampFor=null;
function stampSites(){siteStampFor=S;if(!S.sites)return;for(const s of S.sites)for(let y=s.y;y<s.y+s.h;y++)for(let x=s.x;x<s.x+s.w;x++)if(x>=0&&y>=0&&x<W&&y<H)block[y*W+x]=1}
function siteAt(w){if(!S||!S.sites)return null;for(const s of S.sites){if(!explored[(s.y+2)*W+s.x+2])continue;for(let zz=0;zz<=50;zz+=5){const tx=(w.px/HW+(w.py+zz)/HH)/2,ty=((w.py+zz)/HH-w.px/HW)/2;if(tx>=s.x-.3&&tx<s.x+s.w+.3&&ty>=s.y-.3&&ty<s.y+s.h+.3)return s}}return null}
const lateM=()=>typeof viewPhase==='function'&&viewPhase()>=6;const siteName=s=>s.kind==='merc'?(lateM()?'Foreign volunteers':'Mercenary camp'):'Village';
function siteTap(s,mine){
 if(s.kind==='merc'){const near=units.some(u=>u.o===0&&!u.gar&&rectDist(u.x,u.y,s.x,s.y,s.w,s.h)<7);if(near){showMerc(s);return true}
  if(mine.length){moveGroup(mine,{x:s.x+2,y:s.y+s.h+1});toast(lateM()?'Bring any unit next to the camp, then tap it to recruit foreign volunteers.':'Bring any unit next to the camp, then tap it to hire mercenaries.');return true}toast(siteName(s)+'. Bring a unit next to it, then tap it to hire soldiers for gold.');return true}
 const fs=mine.filter(u=>isMil(u)&&canFight(u));if(fs.length){moveGroup(fs,{x:s.x+2,y:s.y+s.h+.8});toast('Keep soldiers next to the village to claim it.');return true}
 toast(s.o===0?'Your village: it sends you food, wood and gold.':s.o>=0?'This village pays '+P[s.o].civN+'. Hold it with soldiers to take it.':'A free village. Keep soldiers next to it to claim it; it then sends you food, wood and gold.');return true}
function showMerc(s){const p=P[0];{const h=$('#mercScr h2');if(h)h.textContent=siteName(s)}$('#mercList').innerHTML=s.offers.map((f,k)=>`<div class="ach ${f.stock?'got':''}"><b>${f.n} × ${U[eraType(p,f.t)].n}</b><span>${f.g} gold · ${f.stock} left${f.stock<2?' · more arrive every 3 minutes':''}</span><div class="row"><button class="seg1 ${f.stock&&p.res.gold>=f.g?'on':''}" data-hire="${k}">Hire</button></div></div>`).join('');
 $('#mercList').querySelectorAll('[data-hire]').forEach(b=>b.onclick=()=>{const r=hireMerc(0,s,+b.dataset.hire);if(r)toast(r,'bad');else{sfx('ready');showMerc(s)}});$('#mercScr').hidden=false;paused=true}
function hireMerc(o,s,k){const f=s.offers[k],p=P[o];if(!f||!f.stock)return 'None left. More arrive every 3 minutes.';if(p.res.gold<f.g)return 'Not enough gold.';if(p.pop+f.n>p.popCap)return 'Not enough houses for '+f.n+' more units.';
 p.res.gold-=f.g;f.stock--;for(let j=0;j<f.n;j++){const q=freeAround(s);if(!q)break;const u=mkUnit(eraType(p,f.t),o,q.x,q.y);u.merc=1}calcPop(p);p.st.mercs=(p.st.mercs||0)+f.n;return null}
$('#mercClose').onclick=()=>{$('#mercScr').hidden=true;paused=false};
function wildTick(){if(!S.sites)return;if(siteStampFor!==S)stampSites();
 for(const s of S.sites){
  if(s.kind==='merc'){s.refill+=1;if(s.refill>=180){s.refill=0;for(const f of s.offers)f.stock=Math.min(2,f.stock+1)}continue}
  const near=new Map();for(const u of units){if(u.gar||!isMil(u)||!canFight(u))continue;if(rectDist(u.x,u.y,s.x,s.y,s.w,s.h)>2.5)continue;const tm=P[u.o].team!=null?'t'+P[u.o].team:'p'+u.o;if(!near.has(tm))near.set(tm,{o:u.o,n:0});near.get(tm).n++}
  const sideOf=o=>o<0?null:P[o].team!=null?'t'+P[o].team:'p'+o;
  if(near.size===1){const [tm,v]=[...near][0];if(tm!==sideOf(s.o)){if(s.cby<0||sideOf(s.cby)!==tm){s.cby=v.o;s.cp=0}s.cp+=Math.min(5,v.n)*(s.o>=0?.03:.05);
    if(s.cp>=1){const old=s.o;s.o=v.o;s.cp=0;s.cby=-1;P[v.o].st.villages=(P[v.o].st.villages||0)+1;if(v.o===0){toast('Village claimed! It now sends you food, wood and gold.','good',{x:s.x+2,y:s.y+2});chron(`A free village ${where(s.x+2,s.y+2)} swore loyalty to our crown.`)}else if(old===0){toast('A rival took one of your villages!','bad',{x:s.x+2,y:s.y+2});chron(`The ${P[v.o].civN} seized our village ${where(s.x+2,s.y+2)}.`)}else if(myTeam(v.o))toast('Your ally claimed a village.','good')}}else s.cp=Math.max(0,s.cp-.05)}
  else if(near.size===0)s.cp=Math.max(0,s.cp-.02);
  if(s.o>=0&&P[s.o].alive!==false){const r=P[s.o].res;r.food+=.6;r.wood+=.4;r.gold+=.25}}
 // fires
 for(const b of blds){if(b.dead||b.built<1)continue;const d=B[b.type];if(d.wall||d.flat||b.type==='field'||b.type==='well')continue;const mx=bMaxHp(b);
  if(!b.burn&&b.hp<mx*.3&&!nearWell(b)){b.burn=1;if(b.o===0)toastOnce('fire'+b.id,'Your '+d.n.toLowerCase()+' is on fire! Repair it or build a well nearby.',20)}
  if(b.burn){if(b.hp>mx*.5||nearWell(b)){b.burn=0;continue}hit(b,mx*.006,-1,0)}}
 // AI uses villages and mercenaries
 if(S.tick%1200===3)for(const p of P){if(!p.ai||p.alive===false||peace())continue;const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)continue;
  const free=units.filter(u=>u.o===p.i&&isMil(u)&&canFight(u)&&!u.gar&&(!u.task||u.task.auto)&&!(p.ai.waves&&p.ai.waves.has(u.id))&&!(p.ai.raid&&p.ai.raid.includes(u.id)));
  const vs=S.sites.filter(s=>s.kind==='village'&&sideOfS(s.o)!==sideOfS(p.i)).sort((a,b)=>Math.hypot(a.x-tc.x,a.y-tc.y)-Math.hypot(b.x-tc.x,b.y-tc.y));
  if(vs.length&&free.length>=3&&Math.hypot(vs[0].x-tc.x,vs[0].y-tc.y)<60)moveGroup(free.slice(0,4),{x:vs[0].x+2,y:vs[0].y+vs[0].h+.8});
  if(p.res.gold>450){const m=S.sites.find(s=>s.kind==='merc'&&Math.hypot(s.x-tc.x,s.y-tc.y)<55);if(m){const k=m.offers.findIndex(f=>f.stock&&f.g<p.res.gold-200);if(k>=0)hireMerc(p.i,m,k)}}}}
const sideOfS=o=>o<0?'none':P[o].team!=null?'t'+P[o].team:'p'+o;
function nearWell(b){if(b.wellT>S.t)return b.well;b.wellT=S.t+5;b.well=blds.some(w=>w.type==='well'&&w.built>=1&&!isEnemy(w.o,b.o)&&rectDist(w.x+.5,w.y+.5,b.x,b.y,b.w,b.h)<=7);return b.well}
/* wolves: soldiers nearby help out */
function wolfTick(){for(const a of animals){if((a.type!=='wolf'&&a.type!=='bandit')||a.carc||!a.tgt)continue;const t=ents.get(a.tgt);if(!t)continue;
 for(const u of units){if(u.gar||!canFight(u)||ud(u).tag==='shp'||ud(u).tag==='sie')continue;if(Math.abs(u.x-a.x)>6||Math.abs(u.y-a.y)>6)continue;if(u.task&&!u.task.auto&&!(u===t))continue;if(a.noR&&a.noR[u.o]>S.t)continue;if(u.task&&u.task.k==='atk'&&u.task.id===a.id)continue;if(myTeamOf(u.o,t.o)){const keep=u.task&&!u.task.auto&&u.task.k!=='atk'?u.task:null;u.task={k:'atk',id:a.id,auto:1};if(keep)u.task.resume=keep;u.path=null}}}
 for(let i=animals.length-1;i>=0;i--){const a=animals[i];if((a.type==='wolf'||a.type==='bandit')&&a.carc){if(a.type==='bandit'&&units.some(u=>u.o===0&&Math.hypot(u.x-a.x,u.y-a.y)<6)){P[0].res.gold+=20;fx.push({k:'ring',x:a.x,y:a.y,t:0,life:.8,c:'#f2cf6a'})}a.dead=true;ents.delete(a.id);animals.splice(i,1)}}}
const myTeamOf=(a,b)=>a===b||!isEnemy(a,b);
/* drawing */
const siteSpC=new Map();
function siteSprite(kind,sk){const key=kind+sk;let c=siteSpC.get(key);if(c)return c;const pad=22,sc=2.5,zm=80,w=4,h=4;c=document.createElement('canvas');c.width=Math.ceil(((w+h)*HW+pad*2+40)*sc);c.height=Math.ceil(((w+h)*HH+zm+pad*2)*sc);const g=c.getContext('2d');g.scale(sc,sc);c.ox=h*HW+pad;c.oy=zm+pad;c.sc=sc;g.translate(c.ox,c.oy);
 const at=(x,y,f)=>{const p=PJ(x,y,0);g.save();g.translate(p[0],p[1]);f();g.restore()};CUR_CIV=null;
 if(kind==='village'){at(.1,.1,()=>model(g,'house',sk,'#b8a890',1,-1));at(2.1,.3,()=>model(g,'house',sk,'#b8a890',0,-1));at(.3,2.1,()=>model(g,'house',sk,'#b8a890',1,-1));at(2.6,2.6,()=>model(g,'well',sk,'#b8a890',1,-1))}
 else{FNS=true;shadow3(g,.3,.3,1.6,1.6,30);cone(g,1.1,1.1,0,.85,34,'#b8443a','plank');shadow3(g,2.2,1.6,1.4,1.4,26);cone(g,2.9,2.3,0,.7,28,'#e0d0a8','plank');cone(g,1.4,3,0,.6,24,'#4a6a9a','plank');
  cyl(g,2.9,3.4,0,.28,2,'#6a6058','stone','#3a2a1a');for(const [x,y] of [[3.5,.7],[3.75,.7]])box3(g,x,y,0,.06,.06,18,'#6b4a2c',null,'#7a5634');box3(g,3.4,.66,12,.5,.12,2,'#6b4a2c',null,'#7a5634');FNS=false}
 c=defineEdges(c,2,'#1c120a');siteSpC.set(key,c);return c}
/* painted villages: a neutral hamlet of the viewer's era until someone holds it, then the holder's own houses and well */
function villageArt(g,s){if(typeof artOn!=='function'||!artOn())return false;
 if(s.o>=0&&P[s.o]){const sk=P[s.o].style,t=bTier(s.o),hs=bSprite('house',sk,s.o,t);if(!hs.art)return false;const wl=bSprite('well',sk,s.o,t);for(const [c,x,y] of [[hs,s.x,s.y],[hs,s.x+2,s.y],[hs,s.x,s.y+2],[wl,s.x+2.5,s.y+2.5]]){const p=PJ(x,y,0);g.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/c.sc,c.height/c.sc)}return true}
 const er=eraOf(0),[n,im]=artPick([er?'b_village_'+er:'','b_village']);if(!n||!im)return false;const Wt=8*HW*1.04,sc=im.width/Wt,Ht=im.height/sc,p=PJ(s.x,s.y,0);g.drawImage(im,p[0]-Wt/2,p[1]-(Ht-8*HH-Wt*.018),Wt,Ht);return true}
function mercArt(g,s){if(typeof artOn!=='function'||!artOn())return false;const [n,im]=artPick([lateM()?'b_merccamp_e2':'','b_merccamp']);if(!n||!im)return false;const Wt=8*HW*1.04,sc=im.width/Wt,Ht=im.height/sc,p=PJ(s.x,s.y,0);g.drawImage(im,p[0]-Wt/2,p[1]-(Ht-8*HH-Wt*.018),Wt,Ht);return true}
function drawSite(g,s){if(s.kind==='village'&&villageArt(g,s)){siteFlag(g,s);return}if(s.kind==='merc'&&mercArt(g,s))return;const sk=P[0]?P[0].style:'west';const c=siteSprite(s.kind,sk==='norse'?'norse':s.kind==='village'?'west':sk);const p=PJ(s.x,s.y,0);g.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/c.sc,c.height/c.sc);
 const t=performance.now()/1000;
 if(s.kind==='merc'){const f=PJ(s.x+2.9,s.y+3.4,2);for(let k=0;k<4;k++){const ph=(t*1.6+k/4)%1;g.globalAlpha=1-ph;g.fillStyle=ph<.4?'#ffcf4a':'#ff7a2a';g.beginPath();g.arc(f[0]+Math.sin(ph*9+k)*2,f[1]-ph*12,3.2*(1-ph)+1,0,7);g.fill()}g.globalAlpha=1}
 siteFlag(g,s)}
function siteFlag(g,s){const t=performance.now()/1000;const fp=PJ(s.x+3.6,s.y+.4,0);g.strokeStyle='#4a3420';g.lineWidth=1.6;g.beginPath();g.moveTo(fp[0],fp[1]);g.lineTo(fp[0],fp[1]-44);g.stroke();
 const col=s.kind==='merc'?'#c03a2a':s.o>=0?PCOL[s.o]:'#e8e0d0';g.fillStyle=col;g.beginPath();g.moveTo(fp[0],fp[1]-44);for(let k=0;k<=6;k++){const xx=fp[0]+k*3,yy=fp[1]-44+Math.sin(t*4+k*.8)*1.4;g.lineTo(xx,yy)}for(let k=6;k>=0;k--){const xx=fp[0]+k*3,yy=fp[1]-34+Math.sin(t*4+k*.8)*1.4;g.lineTo(xx,yy)}g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.6;g.stroke();
 if(s.cp>0&&s.cby>=0){const c2=PJ(s.x+2,s.y+2,0);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(c2[0]-26,c2[1]-70,52,7);g.fillStyle=PCOL[s.cby];g.fillRect(c2[0]-25,c2[1]-69,50*Math.min(1,s.cp),5)}}
function FIREFX(cull){const t=performance.now()/1000;for(const b of blds){if(b.dead||b.built<1)continue;const hf=b.hp/bMaxHp(b),nF=b.burn?3:hf<.25?3:hf<.5?2:hf<.7?1:0;if(!nF)continue;if(b.o!==0&&!vis[(b.y+1)*W+b.x+1])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);if(!cull(c[0],c[1],160))continue;const zm=(ZMX[b.type]||100)*.45;
 for(let s=0;s<nF;s++){const bx=c[0]+(s-1)*b.w*9,by=c[1]-zm*(.6+.4*((s*37+b.id)%3)/3);for(let k=0;k<6;k++){const ph=(t*1.3+k/6+s*.31+b.id*.17)%1;g2fl(bx+Math.sin(ph*7+k)*3,by-ph*22,(1-ph)*6+1.5,ph)}
  for(let k=0;k<4;k++){const ph=(t*.4+k/4+s*.2)%1;ctx.globalAlpha=(1-ph)*.45;ctx.fillStyle='#3a3430';ctx.beginPath();ctx.arc(bx+ph*14+Math.sin(ph*5)*3,by-22-ph*40,4+ph*10,0,7);ctx.fill()}}ctx.globalAlpha=1}}
function g2fl(x,y,r,ph){ctx.globalAlpha=Math.min(1,(1-ph)*1.3);ctx.fillStyle=ph<.25?'#fff0a0':ph<.55?'#ffb030':'#e0501a';ctx.beginPath();ctx.ellipse(x,y,r*.75,r,0,0,7);ctx.fill()}

/* ---------- AI sea crossings: computer players ferry armies by transport cog ---------- */
let isleFor=null,isle=null;
function isleMap(){if(isleFor===S&&isle&&isle.length===N)return isle;isleFor=S;isle=new Int32Array(N).fill(-1);let id=0;const q=new Int32Array(N);
 for(let s=0;s<N;s++){if(isle[s]>=0||ter[s]===1||ter[s]===4)continue;let h=0,t=0;q[t++]=s;isle[s]=id;while(h<t){const i=q[h++],x=i%W,y=(i/W)|0;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(isle[j]>=0||ter[j]===1||ter[j]===4)continue;isle[j]=id;q[t++]=j}}id++}
 return isle}
function isleAt(x,y){const m=isleMap();x=clamp(Math.floor(x),0,W-1);y=clamp(Math.floor(y),0,H-1);let v=m[y*W+x];if(v>=0)return v;for(let r=1;r<4;r++)for(let k=0;k<8;k++){const xx=x+DX[k]*r,yy=y+DY[k]*r;if(xx>=0&&yy>=0&&xx<W&&yy<H&&m[yy*W+xx]>=0)return m[yy*W+xx]}return -1}
const bIsle=b=>isleAt(b.x+b.w/2,b.y+b.h/2);
function coastPoint(isl,tx,ty){const m=isleMap(),sea=seaMap();let best=null,bd=1e9;for(let y=1;y<H-1;y+=1)for(let x=1;x<W-1;x+=1){const i=y*W+x;if(m[i]!==isl||block[i])continue;let wet=false;for(let k=0;k<4;k++){const j=(y+DY[k])*W+x+DX[k];if(ter[j]===1&&sea.c[j]===sea.big){wet=true;break}}if(!wet)continue;const d=Math.hypot(x-tx,y-ty);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}return best}
function ferryTick(){if(!S||S.editor)return;airborneTick();for(const p of P){if(!p.ai||p.alive===false)continue;const ai=p.ai;const tc=blds.find(b=>b.o===p.i&&(b.type==='tc'||b.type==='castle'));if(!tc)continue;const hi=bIsle(tc);
 if(ai.ferT==null||S.t>=ai.ferT){ai.ferT=S.t+30;const foes=blds.filter(b=>isEnemy(p.i,b.o)&&(b.type==='tc'||b.type==='castle'));ai.overseas=foes.length>0&&foes.every(b=>bIsle(b)!==hi);
  if(ai.overseas){const t=foes.sort((a,b)=>Math.hypot(a.x-tc.x,a.y-tc.y)-Math.hypot(b.x-tc.x,b.y-tc.y))[0];ai.ferTgt={id:t.id,isl:bIsle(t),pt:coastPoint(bIsle(t),t.x+t.w/2,t.y+t.h/2)}}}
 if(!ai.overseas||!ai.ferTgt||!ai.ferTgt.pt)continue;
 const cogs=units.filter(u=>u.o===p.i&&u.type==='cog'),dock=blds.find(b=>b.o===p.i&&b.type==='dock'&&b.built>=1);
 if(dock&&!dock.queue.length&&cogs.length<(ai.diff>=1?2:1)&&p.phase>=0){const c=costOf(p,U.cog.cost,'u','cog');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);dock.queue.push({u:'cog',p:0})}}
 const waiting=[...ai.waves].map(id=>ents.get(id)).filter(u=>u&&!u.gar&&!u.nav&&!(u.noFer>S.t)&&isleAt(u.x,u.y)===hi);
 for(const c of cogs){const f=c.fer||(c.fer={st:'load',t0:S.t});const cargo=(c.cargo||[]).filter(id=>ents.has(id)).length;
  if(f.st==='go'){if(!cargo&&!c.task){f.st='back';const home=dock||tc;c.task={k:'move',x:home.x+home.w/2,y:home.y+home.h/2};c.path=null}else if(cargo&&(!c.task||S.t-(f.g0||S.t)>140)){/* could not get ashore there: try another beach on the same island */f.g0=S.t;f.tries=(f.tries||0)+1;const T=ents.get(ai.ferTgt.id),sp=10+f.tries*8,alt=T?coastPoint(ai.ferTgt.isl,T.x+2+(Math.random()-.5)*sp,T.y+2+(Math.random()-.5)*sp):null,q=alt||ai.ferTgt.pt;c.task={k:'land',x:q.x,y:q.y};c.path=null}continue}
  if(f.st==='back'){if(!c.task){f.st='load';f.t0=S.t;c.moor=null}continue}
  if(!c.moor){const sp=(dock&&shoreNear(dock.x+1,dock.y+1,14))||shoreNear(c.x,c.y,20);if(sp){c.moor={x:sp.x,y:sp.y};c.moorT=S.t}}if(c.moor&&!c.task&&Math.hypot(c.x-c.moor.x,c.y-c.moor.y)>2.2){if(S.t-(c.moorT||0)>40){const sp=shoreNear(c.x,c.y,20);if(sp){c.moor={x:sp.x,y:sp.y};c.moorT=S.t}}c.task={k:'move',x:c.moor.x,y:c.moor.y};c.path=null}if(!waiting.length&&!cargo)continue;
  const room=U.cog.cap-cargo;const boarding=waiting.filter(u=>u.task&&u.task.k==='board'&&u.task.id===c.id).length;let free=room-boarding;
  for(const u of waiting){if(free<=0)break;if(u.task&&u.task.k==='board')continue;u.task={k:'board',id:c.id};u.path=null;free--}
  if(!cargo)f.t0=S.t;const still=waiting.some(u=>!(u.task&&u.task.k==='board'));
  if(cargo>0&&(room<=0||(!boarding&&!still)||S.t-f.t0>40)){f.st='go';f.g0=S.t;f.tries=0;c.task={k:'land',x:ai.ferTgt.pt.x,y:ai.ferTgt.pt.y};c.path=null}}}}

/* ---------- AI airborne assault: transport planes fly to an enemy town, drop paratroopers beside it, fly home ---------- */
function dropZone(o,b){const cx=b.x+b.w/2,cy=b.y+b.h/2,c=[];for(let r=3;r<=6;r++)for(let k=0;k<16;k++){const a=k*Math.PI/8,x=Math.floor(cx+Math.cos(a)*r),y=Math.floor(cy+Math.sin(a)*r);if(x<2||y<2||x>=W-2||y>=H-2)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i])continue;
  /* stay out from under towers, bunkers and anti-air */let hot=0;for(const d of blds){if(!isEnemy(o,d.o)||d.built<1)continue;const D=B[d.type];if(!(D.arr||D.atk||d.type==='sam'||d.type==='bunker'))continue;if(Math.hypot(d.x+D.w/2-x,d.y+D.h/2-y)<6)hot++}c.push({x:x+.5,y:y+.5,hot})}
 if(!c.length)return null;c.sort((a,b)=>a.hot-b.hot);const best=c.filter(q=>q.hot===c[0].hot);return best[Math.floor(Math.random()*best.length)]}
function airborneTick(){if(peace())return;for(const p of P){if(!p.ai||p.alive===false||p.phase<8)continue;const ai=p.ai,planes=units.filter(u=>u.o===p.i&&u.type==='transport'&&!u.dead);
  /* an island power keeps a second plane */if(ai.overseas&&ai.diff>=1&&planes.length===1&&p.res.gold>1200&&p.res.wood>500&&p.pop<p.popCap-6){const af=blds.find(b=>b.o===p.i&&b.type==='airfield'&&b.built>=1&&!b.queue.length),c=costOf(p,U.transport.cost,'u','transport');if(af&&afford(p,c)){pay(p,c);af.queue.push({u:'transport',p:0})}}
  const needF=ai.overseas?450:650,needG=ai.overseas?300:450;
  for(const t of planes){if(t.rtb||t.gar)continue;const ready=(t.abCd||0)<=S.t+12&&p.res.food>=needF&&p.res.gold>=needG&&p.pop+5<=p.popCap;
   if(!ready){if(t.dz){t.dz=null}if(!t.gnd&&!t.fl&&(!t.task||t.task.k==='atk')){const b=airBase(t);if(b&&b.d>3){t.task={k:'move',x:b.x,y:b.y};t.path=null}else if(t.task)t.task=null}continue}
   let T=t.dz&&ents.get(t.dz.id);if(!T||T.dead||!isEnemy(p.i,T.o)){t.dz=null;const foes=blds.filter(b=>isEnemy(p.i,b.o)&&b.built>=1&&(b.type==='tc'||b.type==='castle'));const pool=foes.length?foes:blds.filter(b=>isEnemy(p.i,b.o)&&!B[b.type].flat&&!B[b.type].wall);if(!pool.length)continue;
    T=pool.sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];const z=dropZone(p.i,T);if(!z)continue;t.dz={id:T.id,x:z.x,y:z.y}}
   const d=Math.hypot(t.dz.x-t.x,t.dz.y-t.y);
   if(d<1.6){if((t.abCd||0)<=S.t){const before=new Set(units.map(u=>u.id));if(useAbil(t,'paradrop')){for(const u of units)if(!before.has(u.id)&&u.o===p.i){ai.waves.add(u.id);u.task={k:'atk',id:T.id,wave:1};u.path=null}ai.drops=(ai.drops||0)+1;if(T.o===0&&!(airborneTick.t>S.t)){airborneTick.t=S.t+60;toast('Enemy paratroopers are landing by our town!','bad',{x:t.dz.x,y:t.dz.y})}}
     t.dz=null;const b=airBase(t);if(b){t.task={k:'move',x:b.x,y:b.y};t.path=null}}}
   else if(!t.task||t.task.k!=='move'||Math.hypot(t.task.x-t.dz.x,t.task.y-t.dz.y)>.5){t.task={k:'move',x:t.dz.x,y:t.dz.y};t.path=null}}}}

/* ---------- smarter AI: adapts to the player, uses siege towers, taunts ---------- */
function aiScout(p){const ai=p.ai;if(ai.seenT&&S.t-ai.seenT<60)return ai.seen;ai.seenT=S.t;const foe=units.filter(u=>isEnemy(p.i,u.o)&&isMil(u)&&!u.gar);const n=foe.length||1;
 const c={cav:0,arc:0,inf:0,sie:0};for(const u of foe){const t=ud(u).tag;if(c[t]!=null)c[t]++}
 const forts=blds.filter(b=>isEnemy(p.i,b.o)&&((B[b.type].wall&&b.type!=='wire')||b.type==='tower'||b.type==='sentry'||b.type==='castle')).length;
 const rush=lastHitBy0(p)<480;ai.seen={cav:c.cav/n,arc:c.arc/n,inf:c.inf/n,n:foe.length,forts,walls:blds.filter(b=>isEnemy(p.i,b.o)&&isWallB(b)).length,rush};return ai.seen}
function lastHitBy0(p){return p.ai.firstHit!=null?p.ai.firstHit:1e9}
function aiCounterPick(p,opts,b){const s=aiScout(p);if(!s||!opts.length)return null;const w=opts.map(t=>{const d=U[t];let v=1;
  if(s.cav>.35&&(/spear|pike|halberd|mameluke/.test(t)))v*=3.2;if(s.arc>.35&&d.tag==='cav')v*=2.6;if(s.arc>.35&&/woad|samurai|militia|manatarms|longsword/.test(t))v*=1.4;if(s.inf>.5&&d.tag==='arc')v*=2.2;
  if(t==='stower')v*=s.walls>=6?2.5:0;if((t==='ram'||t==='treb'||t==='mangonel'||t==='bombard'||t==='fieldgun'||t==='artillery'||t==='howitzer'||t==='rocket')&&s.forts>=5)v*=2.2;if(d.ph>=4)v*=2.5;if(d.ph>=5)v*=1.6;if(d.ph>=6)v*=1.5;if(d.ph>=7)v*=1.5;if(d.ph>=8)v*=1.5;if(d.ph>=9)v*=1.5;if(t==='aagun')v*=.4;if(d.uu)v*=1.5;if(isHero(t))v*=.6;return v});
 const tot=w.reduce((a,b)=>a+b,0);if(!tot)return null;let r=Math.random()*tot;for(let i=0;i<opts.length;i++){r-=w[i];if(r<=0)return opts[i]}return opts[0]}
function aiSiegeTick(){for(const u of units){if(u.type!=='stower'||!P[u.o]||!P[u.o].ai||u.dockW)continue;if(u.task&&u.task.k==='dock')continue;if(u.task&&u.task.k==='move'&&Math.random()<.5)continue;
  let best=null,bd=1e9;for(const w of blds){if(!isWallB(w)||!isEnemy(u.o,w.o)||(w.noR&&w.noR[u.o]>S.t))continue;const d=Math.hypot(w.x-u.x,w.y-u.y);if(d<bd){bd=d;best=w}}if(best){u.task={k:'dock',id:best.id};u.path=null}}
 for(const p of P){if(!p.ai||p.alive===false)continue;aiScout(p);const s=p.ai.seen;if(!s)continue;
  if(p.phase>=2&&s.walls>=6){if(!blds.some(b=>b.o===p.i&&b.type==='workshop')&&p.res.wood>=320&&!p.ai.wsT){p.ai.wsT=1;const home=blds.find(b=>b.o===p.i&&b.type==='tc');if(home)aiBuild(p,'workshop',home.x+2+(Math.random()-.5)*14,home.y+2+(Math.random()-.5)*14)}const has=k=>p.techs.has?p.techs.has(k):p.techs.includes(k);
   if(!has('ladders')&&techOk(p,'ladders')){const br=blds.find(b=>b.o===p.i&&b.type==='barracks'&&b.built>=1&&!b.queue.length);const c=costOf(p,TECH.ladders.cost,'t');if(br&&afford(p,c)){pay(p,c);br.queue.push({t:'ladders',p:0})}}
   if(units.filter(u=>u.o===p.i&&u.type==='stower').length<(p.ai.diff>=2?2:1)){const ws=blds.find(b=>b.o===p.i&&b.type==='workshop'&&b.built>=1&&!b.queue.length);const c=costOf(p,U.stower.cost,'u','stower');if(ws&&afford(p,c)&&p.pop<p.popCap){pay(p,c);ws.queue.push({u:'stower',p:0,n:1})}}}
  if(s.rush&&!p.ai.rushDef&&S.t<900){p.ai.rushDef=1;const home=blds.find(b=>b.o===p.i&&b.type==='tc');if(home&&p.res.wood>=120)aiBuild(p,'sentry',home.x+2+(Math.random()-.5)*8,home.y+2+(Math.random()-.5)*8)}}}
/* taunts */
const TAUNT={wave:['Your walls will crumble before us!','Our army marches. Pray for mercy.','We are coming for your crown!','Hide your villagers, we are close!'],
 win:['Ha! Another of your buildings burns.','Is that all your kingdom can muster?','Your realm grows smaller by the hour.'],
 lose:['Enough! We will remember this.','You fight well... for now.','Our scouts warned us about you.'],
 mercy:['Mercy! Name your price and spare our town!','We yield! Let us speak of peace.','Stay your blades, we beg you!'],
 phase:['Our kingdom grows mighty. Tremble!','Behold our new age of glory!']};
function taunt(p,kind){if(!p||!p.ai||S.spectate||!isEnemy(0,p.i)||SETS.adv===0)return;p.ai.tauntT=p.ai.tauntT||0;if(S.t-p.ai.tauntT<90&&kind!=='mercy')return;p.ai.tauntT=S.t;const l=TAUNT[kind];const m=(typeof leaderLine==='function'&&leaderLine(p,kind))||l[(Math.random()*l.length)|0];
 toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“${m}”`,'chat');if(SETS.voice!==0&&window.speechSynthesis&&AU.set.sfx)try{const ut=new SpeechSynthesisUtterance(m);const lang=VLANG[p.civ]||'en-GB';const v=pickVoice('en-GB');ut.lang='en-GB';if(v)ut.voice=v;ut.pitch=.6+((p.i*.13)%.3);ut.rate=1;ut.volume=.8;speechSynthesis.cancel();speechSynthesis.speak(ut)}catch(e){}}
function tauntTick(){if(!S||S.spectate||S.sandbox)return;for(const p of P){if(!p.ai||p.alive===false||!isEnemy(0,p.i))continue;const ai=p.ai;const nw=ai.waves?ai.waves.size:0;if(nw>3&&!(ai._wv>3))taunt(p,'wave');ai._wv=nw;
 if(ai._ph!=null&&p.phase>ai._ph)taunt(p,'phase');ai._ph=p.phase;
 const tc=blds.find(b=>b.o===p.i&&b.type==='tc');const army=units.filter(u=>u.o===p.i&&isMil(u)).length,mine=units.filter(u=>u.o===0&&isMil(u)).length;
 if(tc&&(tc.hp<bMaxHp(tc)*.4||army<3&&mine>15)&&S.t-(ai.mercyT||-999)>300){ai.mercyT=S.t;taunt(p,'mercy')}}}
function noteAIKill(e,by){if(by==null||by===0||!P[by]||!P[by].ai)return;if(e.o===0&&e.k==='b'&&!B[e.type].wall)taunt(P[by],'win');}
function noteP0Hit(t,ao){if(ao===0&&t.o>0&&P[t.o]&&P[t.o].ai&&P[t.o].ai.firstHit==null)P[t.o].ai.firstHit=S.t}

/* ---------- computer players dig in: trenches with wire in front, minefields, and railways ---------- */
// can the computer spend this without touching what it is saving for the next age?
function aiSpare(p,c,k){if(!R4.every(r=>(p.res[r]||0)>=(c[r]||0)*(k||1)))return false;if(!p.ai.saving)return true;const np=PHASE_UP[p.phase],pc=np&&TECH[np].cost;return !pc||R4.every(r=>!(c[r]>0)||p.res[r]-c[r]*(k||1)>=(pc[r]||0))}
// a free builder near a spot (same rule aiBuild uses), or null
function aiBuilder(p,x,y,skip){const ws=units.filter(u=>u.o===p.i&&canBuild(u)&&!u.gar&&u!==skip&&(!u.task||u.task.k!=='build')&&!p.ai.waves.has(u.id));if(!ws.length)return null;
 ws.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));return ws.find(u=>ud(u).tag==='vil'&&(!u.task||u.task.k==='gather'&&u.task.rt!=='gold'))||ws[0]}
// pay for and lay a run of one-tile pieces (wire, track), one builder working down the queue
function aiLay(p,type,tiles,max){if(!tiles.length)return 0;const v=aiBuilder(p,tiles[0][0],tiles[0][1]);if(!v)return 0;const c=B[type].cost,ids=[];
 for(const [x,y] of tiles){if(ids.length>=max||!afford(p,c))break;if(!canPlace(type,x,y,p.i,false))continue;pay(p,c);ids.push(mkBld(type,p.i,x,y,false).id)}
 if(!ids.length)return 0;const give=(u,list)=>{const prev=u.task&&u.task.k!=='build'?u.task:null;if(prev&&prev.ph!=='ret')prev.ph=null;u.task={k:'build',id:list[0],q:list.slice(1),prev};u.path=null};
 give(v,ids);if(ids.length>14){const h=aiBuilder(p,tiles[tiles.length-1][0],tiles[tiles.length-1][1],v);if(h)give(h,ids.slice().reverse())}return ids.length}
function aiFort(p,ai,home,mb,army,R){if(p.phase<6||ai.t%5!==2)return;const o=p.i;
 // which way is the enemy? (looked up again every half minute)
 if(ai.frT==null||ai.t-ai.frT>=30){ai.frT=ai.t;const e=aiNearestEnemyBld(p,home,0);ai.frA=e?Math.atan2(e.y+e.h/2-home.y,e.x+e.w/2-home.x):null;ai.frD=e?Math.hypot(e.x+e.w/2-home.x,e.y+e.h/2-home.y):0}
 if(ai.frA==null)return;
 aiRail(p,ai,home,mb,R);
 if(ai.diff<1||p.phase<7)return;
 const fa=ai.frA,has=t=>mb.filter(b=>b.type===t),pend=t=>mb.some(b=>b.type===t&&b.built<1),rich=aiSpare(p,{wood:260});
 // trenches on the side facing the enemy, each held by a few riflemen
 const tr=has('trench');
 if(rich&&tr.length<1+ai.diff&&!pend('trench')&&R.wood>=260&&ai.t-(ai.trT||0)>=45){ai.trT=ai.t;const off=[0,.6,-.6,1.2,-1.2][tr.length%5],r=clamp(ai.frD*.4,9,13);aiBuild(p,'trench',home.x+Math.cos(fa+off)*r,home.y+Math.sin(fa+off)*r,0,4)}
 for(const t of tr){if(t.built<1)continue;const want=Math.min(B.trench.gar,2+ai.diff);let need=want-t.gar.length-army.filter(u=>u.task&&u.task.k==='gar'&&u.task.id===t.id).length;if(need<=0)continue;
  const c=army.filter(u=>!u.gar&&!u.nav&&!u.air&&uRng(u)>0&&ud(u).tag==='arc'&&!ud(u).hero&&!ud(u).cit&&!ai.raid.includes(u.id)&&Math.hypot(u.x-t.x,u.y-t.y)<(ai.waves.has(u.id)?22:40)&&(!u.task||u.task.k==='move'||(ai.waves.has(u.id)&&u.task.k==='atk'&&!u.swing&&u.cd<=0))).sort((a,b)=>(ai.waves.has(a.id)?50:0)-(ai.waves.has(b.id)?50:0)+Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y));
  // free riflemen first; when the whole army is out on the attack, keep back the ones still close to home
  for(const u of c){if(need--<=0)break;ai.waves.delete(u.id);u.task={k:'gar',id:t.id};u.path=null}}
 // a short belt of wire three tiles out in front of every trench and bunker (short, so our own people walk round the ends)
 if(rich&&R.wood>=150&&has('wire').length<10+ai.diff*8){ai.wired=ai.wired||{};const f=mb.find(b=>(b.type==='trench'||b.type==='bunker')&&b.built>=1&&!ai.wired[b.id]);
  if(f){ai.wired[f.id]=1;const cx=f.x+.5,cy=f.y+.5,a=Math.atan2(cy-home.y,cx-home.x),px=Math.floor(cx+Math.cos(a)*3),py=Math.floor(cy+Math.sin(a)*3),vx=Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?0:1,vy=1-vx;
   const tiles=[];for(let k=-2;k<=2;k++)tiles.push([px+vx*k,py+vy*k]);aiLay(p,'wire',tiles,5)}}
 // hidden minefields scattered across the approach
 if(p.phase>=8&&rich&&R.gold>=150&&R.wood>=90&&ai.t-(ai.mineT||0)>=40){const mn=has('minefield');if(mn.length<2+ai.diff*2&&!pend('minefield')){ai.mineT=ai.t;
   const a=fa+(Math.random()-.5)*1.8,r=Math.min(14+Math.random()*7,ai.frD*.55),x=home.x+Math.cos(a)*r,y=home.y+Math.sin(a)*r;if(r>=10&&!mn.some(m=>Math.hypot(m.x-x,m.y-y)<3))aiBuild(p,'minefield',x,y,0,2)}}}
// railways (after the Railways research): a spur from the town centre towards the front, then lines out to the far work sites
function aiRail(p,ai,home,mb,R){if(ai.t%20!==7)return;
 // the research first: walk back down what Railways needs and queue the first missing step at an idle market
 if(p.techs.indexOf('railways')<0){let tid='railways';for(let k=0;k<6&&TECH[tid].req&&p.techs.indexOf(TECH[tid].req)<0;k++)tid=TECH[tid].req;
  if(techOk(p,tid)){const bt=Object.keys(B).find(k=>B[k].tech&&B[k].tech.indexOf(tid)>=0),b=mb.find(x=>x.type===bt&&x.built>=1&&!x.queue.length),c=costOf(p,TECH[tid].cost,'t');if(b&&R4.every(r=>(R[r]||0)>=(c[r]||0)*1.1)){pay(p,c);b.queue.push({t:tid,p:0})}
   // late computers run short of wood while sitting on gold: buy the planks for it
   else if(b&&R.wood<(c.wood||0)*1.1&&R.gold>(c.gold||0)+1500){barter(p,'wood',true);barter(p,'wood',true)}}return}if(R.wood<260||R.stone<160)return;
 const o=p.i,room=24+ai.diff*22-mb.filter(b=>b.type==='rail').length;if(room<4)return;const tc=mb.find(b=>b.type==='tc'&&b.built>=1);if(!tc)return;ai.railed=ai.railed||{};
 let g=null;
 if(!ai.railed.front&&ai.diff>=1){ai.railed.front=1;const r=clamp(ai.frD*.5,8,20),x=clamp(Math.round(home.x+Math.cos(ai.frA)*r),1,W-2),y=clamp(Math.round(home.y+Math.sin(ai.frA)*r),1,H-2);g=[x,y,x,y,false]}
 else{const want=['storehouse','farmstead','market','factory','refinery','barracks','airfield','workshop','castle','stable','range'];let best=null,bd=8.9;
  for(const b of mb){if(b.built<1||ai.railed[b.id]||want.indexOf(b.type)<0)continue;const d=Math.hypot(b.x+b.w/2-home.x,b.y+b.h/2-home.y);if(d>bd&&d<=38){bd=d;best=b}}
  if(best){ai.railed[best.id]=1;g=[best.x,best.y,best.x+best.w-1,best.y+best.h-1,true]}}
 if(!g)return;
 // start on the free tile beside the town centre that is nearest the goal
 let s=null,sd=1e9;for(let y=tc.y-1;y<=tc.y+tc.h;y++)for(let x=tc.x-1;x<=tc.x+tc.w;x++){if(x<0||y<0||x>=W||y>=H||!pass(y*W+x,o,0))continue;const d=Math.hypot(x-(g[0]+g[2])/2,y-(g[1]+g[3])/2);if(d<sd){sd=d;s=[x,y]}}
 if(!s)return;const r=findPath(o,0,s[0]+.5,s[1]+.5,g[0],g[1],g[2],g[3],g[4]);if(r.pts.length<4)return;
 // the path wanders and steps diagonally; track only joins edge to edge and looks best in long straight runs, so replace it with as few straight legs as will fit
 const free=(x,y,strict)=>{if(x<0||y<0||x>=W||y>=H)return false;const i=y*W+x;return pass(i,o,0)&&(!strict||!occ[i]||(roadM&&roadM[i]===2))};
 const leg=(a,b,xf,strict)=>{const out=[];let x=a[0],y=a[1];const sx=Math.sign(b[0]-x),sy=Math.sign(b[1]-y);for(let k=0;k<2;k++){if(k===0?xf:!xf){while(x!==b[0]){x+=sx;if(!free(x,y,strict))return null;out.push([x,y])}}else{while(y!==b[1]){y+=sy;if(!free(x,y,strict))return null;out.push([x,y])}}}return out};
 const raw=[s];for(const q of r.pts)raw.push([q.x|0,q.y|0]);const tiles=[s];let i=0,xf=Math.abs(raw[raw.length-1][0]-s[0])>=Math.abs(raw[raw.length-1][1]-s[1]);
 while(i<raw.length-1){let l=null,j=Math.min(raw.length-1,i+40);for(;j>i+1;j--){l=leg(raw[i],raw[j],xf,true)||leg(raw[i],raw[j],!xf,true);if(l)break}
  if(!l){j=i+1;l=leg(raw[i],raw[j],xf,false)||leg(raw[i],raw[j],!xf,false)||[raw[j]]}for(const t of l)tiles.push(t);i=j}
 aiLay(p,'rail',tiles,Math.min(room,40))}

// ---- trade: when the gold seams near home run out, the computer earns its gold the way a player does:
// a second market a good walk from the first, trade carts between the two, and more factories.
function aiTrade(p,ai,home,mb,my,R,room){if(p.phase<3||ai.t%10!==4)return;
 if(ai.t%60===4||ai.dry==null)ai.dry=nearestRes(RT.gold,home.x,home.y,36,false,0)<0?1:0;const dry=ai.dry;
 const mks=mb.filter(b=>b.type==='market'&&b.built>=1),pend=mb.some(b=>b.type==='market'&&b.built<1);
 const want=dry?4+ai.diff*2:p.phase>=5?1+ai.diff:0;if(!want)return;const sv=ai.saving;
 if(dry&&p.phase>=6&&mb.filter(b=>b.type==='factory').length<2+ai.diff&&afford(p,B.factory.cost)){ai.saving=false;aiBuild(p,'factory',home.x,home.y,7,18);ai.saving=sv}
 if(mks.length===1&&!pend&&R.wood>=B.market.cost.wood+60){const m0=mks[0],lc=landAt(home.x,home.y),base=(ai.frA!=null?ai.frA:ai.t)+Math.PI;ai.saving=false;
  out:for(const r of [28,23,18])for(const da of [0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6]){const x=Math.round(m0.x+Math.cos(base+da)*r),y=Math.round(m0.y+Math.sin(base+da)*r);if(x<4||y<4||x>W-5||y>H-5||landAt(x,y)!==lc)continue;
   if(units.some(u=>isEnemy(p.i,u.o)&&Math.hypot(u.x-x,u.y-y)<10)||blds.some(b=>isEnemy(p.i,b.o)&&!B[b.type].flat&&Math.hypot(b.x-x,b.y-y)<14))continue;if(aiBuild(p,'market',x,y,0,5))break out}
  ai.saving=sv;return}
 if(mks.length<2)return;let a=mks[0],b=mks[1],bd=0;for(const m of mks)for(const n of mks){const d=Math.hypot(m.x-n.x,m.y-n.y);if(d>bd){bd=d;a=m;b=n}}if(bd<10)return;
 const carts=my.filter(u=>u.type==='trader');for(const c of carts)if(!c.task&&!(c.noTr>S.t)){c.task={k:'trade',a:a.id,b:b.id,leg:0};c.path=null}
 if(carts.length<want&&room>0&&!carts.some(c=>c.noTr>S.t)){const mk=mks.find(m=>m.queue.length<1),c=costOf(p,U.trader.cost,'u','trader');if(mk&&afford(p,c)&&unitOk(p,'trader',mk)){pay(p,c);mk.queue.push({u:'trader',p:0})}}}
/* ---------- sprites: isometric 3D kit ---------- */
const sprC=new Map();
const HW=32,HH=16,ZS=32;
const LV=(()=>{const v=[.3,.85,1.15],n=Math.hypot(...v);return v.map(a=>a/n)})();
const VV=[.577,.577,.577];
const PJ=(x,y,z)=>[(x-y)*HW,(x+y)*HH-(z||0)];
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}const hx=v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0');return'#'+hx(r)+hx(g)+hx(b)}
function mul(hex,f){const n=parseInt(hex.slice(1),16);return`rgb(${Math.min(255,(n>>16)*f)|0},${Math.min(255,(n>>8&255)*f)|0},${Math.min(255,(n&255)*f)|0})`}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
let SOFTE=true;
/* material grain: fine and medium noise plus grime toward the base, so flat paint reads as stone, wood, cloth */
function grainPass(c,o={}){const w=c.width,h=c.height;if(!w||!h)return c;const g=c.getContext('2d',{willReadFrequently:true});const id=g.getImageData(0,0,w,h),d=id.data;const fine=o.fine??.07,med=o.med??.06,grime=o.grime??.12,sc=o.sc||3;
 const hsh=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=(n^(n>>>13))*1274126177|0;return ((n^(n>>>16))>>>0)/4294967295};const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;const a=hsh(xi,yi),b=hsh(xi+1,yi),c2=hsh(xi,yi+1),e=hsh(xi+1,yi+1);const ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);return (a*(1-ux)+b*ux)*(1-uy)+(c2*(1-ux)+e*ux)*uy};
 let y0=h,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x+=3)if(d[(y*w+x)*4+3]>200){if(y<y0)y0=y;y1=y;break}const inv=1/Math.max(1,y1-y0);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o4=(y*w+x)*4;if(d[o4+3]<200)continue;const f=1+(hsh(x,y)-.5)*2*fine+(vn(x/(sc*2.2),y/(sc*2.2))-.5)*2*med-Math.max(0,(y-y0)*inv-.7)/.3*grime-(o.streak?Math.max(0,vn(x/(sc*1.1)+50,y/(sc*14))-.62)*o.streak:0);d[o4]*=f;d[o4+1]*=f;d[o4+2]*=f}
 g.putImageData(id,0,0);return c}
function defineEdges(c,px,col){const g=c.getContext('2d'),w=c.width,h=c.height;const id=g.getImageData(0,0,w,h),d=id.data;const m=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++)m[i]=d[i*4+3]>150?1:0;const n=parseInt(col.slice(1),16),cr=n>>16,cg=n>>8&255,cb=n&255;const r2=px*px+.5;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(m[i])continue;let hit=false;
  for(let dy=-px;dy<=px&&!hit;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-px;dx<=px;dx++){if(dx*dx+dy*dy>r2)continue;const xx=x+dx;if(xx>=0&&xx<w&&m[yy*w+xx]){hit=true;break}}}
  if(hit){const o=i*4,a=d[o+3]/255;let nr=cr,ng=cg,nb=cb;for(const q of [i-1,i+1,i-w,i+w])if(q>=0&&q<w*h&&m[q]){nr=d[q*4]*.42+cr*.25;ng=d[q*4+1]*.42+cg*.25;nb=d[q*4+2]*.42+cb*.25;break}const k=SOFTE?.45:.9;d[o]=nr*k+d[o]*(1-k)*a;d[o+1]=ng*k+d[o+1]*(1-k)*a;d[o+2]=nb*k+d[o+2]*(1-k)*a;d[o+3]=255*Math.max(k,a)}}
 g.putImageData(id,0,0);return c}
function fnorm(p,c){const u=[(p[1][0]-p[0][0])*ZS,(p[1][1]-p[0][1])*ZS,p[1][2]-p[0][2]],v=[(p[2][0]-p[0][0])*ZS,(p[2][1]-p[0][1])*ZS,p[2][2]-p[0][2]];
 let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(n[0],n[1],n[2])||1;n=[n[0]/l,n[1]/l,n[2]/l];
 if(c){let fx=0,fy=0,fz=0;for(const q of p){fx+=q[0];fy+=q[1];fz+=q[2]}fx/=p.length;fy/=p.length;fz/=p.length;if(n[0]*(fx-c[0])*ZS+n[1]*(fy-c[1])*ZS+n[2]*(fz-c[2])<0)n=[-n[0],-n[1],-n[2]]}return n}
function Q(p,s,t){const a0=p[0][0]+(p[1][0]-p[0][0])*s,a1=p[0][1]+(p[1][1]-p[0][1])*s,a2=p[0][2]+(p[1][2]-p[0][2])*s,b0=p[3][0]+(p[2][0]-p[3][0])*s,b1=p[3][1]+(p[2][1]-p[3][1])*s,b2=p[3][2]+(p[2][2]-p[3][2])*s;return PJ(a0+(b0-a0)*t,a1+(b1-a1)*t,a2+(b2-a2)*t)}
function seg(g,p,s0,t0,s1,t1){const a=Q(p,s0,t0),b=Q(p,s1,t1);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}
function sub(g,p,s0,s1,t0,t1){const a=Q(p,s0,t0),b=Q(p,s1,t0),c=Q(p,s1,t1),d=Q(p,s0,t1);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath()}
let FNS=false;const flen=(a,c)=>Math.hypot((c[0]-a[0])*ZS,(c[1]-a[1])*ZS,c[2]-a[2]);
function face(g,p,col,tex,c,o){if(p.length===3)p=[p[0],p[1],p[2],p[2]];const n=fnorm(p,c);if(n[0]*VV[0]+n[1]*VV[1]+n[2]*VV[2]<=.002&&!(o&&o.force))return false;
 const b=.52+.55*Math.max(0,n[0]*LV[0]+n[1]*LV[1]+n[2]*LV[2]);const s=p.map(q=>PJ(q[0],q[1],q[2]));
 g.beginPath();g.moveTo(s[0][0],s[0][1]);for(let i=1;i<4;i++)g.lineTo(s[i][0],s[i][1]);g.closePath();g.fillStyle=mul(col,b);g.fill();
 if(tex){g.save();g.clip();const pt=PTX[tex];if(!(pt&&ptexFace(g,p,pt[0],b,pt[1]))){const fb=pt?pt[2]:tex;if(fb)texture(g,p,fb,col,b)}g.restore()}
 if(!(o&&o.ns)&&!FNS){g.beginPath();g.moveTo(s[0][0],s[0][1]);for(let i=1;i<4;i++)g.lineTo(s[i][0],s[i][1]);g.closePath();g.strokeStyle=mul(col,b*.5);g.lineWidth=.7;g.stroke()}
 return true}
/* painted surfaces for pieces that must join their neighbours (walls, palisades): [painting, screen px per texture tile, drawn fallback] */
const PTX={pstone:['t_wallstone',210,'stone'],psand:['t_wallsand',210,'sand'],pwood:['t_palwood',150,null],pbrick:['t_wallbrick',260,'stone'],pconc:['t_wallconc',300,'stone']};let WERA='',NOCREN=false;
// fill the current (clipped) path with a painted texture laid along the face's own axes, then shade it like the drawn faces
function ptexFace(g,p,n,b,ts){const im=typeof ptexImg==='function'?ptexImg(n):null;if(!im)return false;const s=p.map(q=>PJ(q[0],q[1],q[2]));
 const Lu=Math.hypot(s[1][0]-s[0][0],s[1][1]-s[0][1])||1,Lv=Math.hypot(s[3][0]-s[0][0],s[3][1]-s[0][1])||1;ptexFill(g,im,s[0],s[1],s[3],Lu/ts,Lv/ts);
 if(b<1){g.fillStyle=`rgba(20,14,8,${Math.min(.6,(1-b)*.9)})`;g.fill()}else if(b>1){g.fillStyle=`rgba(255,240,210,${Math.min(.25,(b-1)*.7)})`;g.fill()}return true}
function ptexFill(g,im,a,b,d,ru,rv){const pat=g.createPattern(im,'repeat');if(!pat)return;const W=im.width,H=im.height;
 // ru/rv = how many copies of the painting fit along each edge
 pat.setTransform(new DOMMatrix([(b[0]-a[0])/(ru*W),(b[1]-a[1])/(ru*W),(d[0]-a[0])/(rv*H),(d[1]-a[1])/(rv*H),a[0],a[1]]));g.fillStyle=pat;g.fill()}
function texture(g,p,k,col,b){const Lu=flen(p[0],p[1]),Lv=Math.max(flen(p[0],p[3]),flen(p[1],p[2]));const dark=mul(col,b*.6),lite=mul(col,Math.min(1.4,b*1.22));g.lineWidth=.7;
 if(k==='stone'){const rows=Math.max(2,Math.round(Lv/5.5)),cols=Math.max(2,Math.round(Lu/9));{let sd=Math.round(Lu*13+Lv*7)+1;const rn=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let r=0;r<rows;r++)for(let c=0;c<=cols;c++){const v=rn();const s0=(c-(r%2?.5:0))/cols;g.fillStyle=v<.5?`rgba(0,0,0,${.03+v*.16})`:`rgba(255,248,230,${(v-.5)*.2})`;sub(g,p,Math.max(0,s0),Math.min(1,s0+1/cols),r/rows,(r+1)/rows);g.fill();if(r>=rows-2&&rn()<.25){g.fillStyle='rgba(70,100,40,.22)';sub(g,p,Math.max(0,s0),Math.min(1,s0+.6/cols),(r+.5)/rows,(r+1)/rows);g.fill()}}}g.fillStyle='rgba(255,255,255,.08)';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if((r*7+c*13)%4===0){sub(g,p,(c+(r%2?.5:0))/cols,(c+.9+(r%2?.5:0))/cols,r/rows,(r+.9)/rows);g.fill()}
  g.fillStyle='rgba(0,0,0,.07)';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if((r*5+c*3)%5===0){sub(g,p,c/cols,(c+.9)/cols,r/rows,(r+.9)/rows);g.fill()}
  g.strokeStyle=dark;g.globalAlpha=.7;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const s=(c+(r%2?.5:0))/cols;if(s>0&&s<1)seg(g,p,s,r/rows,s,(r+1)/rows)}g.stroke();g.strokeStyle=lite;g.globalAlpha=.35;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,(r+.12)/rows,1,(r+.12)/rows);g.stroke();g.globalAlpha=1}
 else if(k==='plank'){g.strokeStyle=dark;g.beginPath();const n=Math.max(3,Math.round(Lu/4));for(let i=1;i<n;i++)seg(g,p,i/n,0,i/n,1);g.stroke();g.strokeStyle=lite;g.globalAlpha=.4;g.beginPath();for(let i=0;i<n;i++)seg(g,p,(i+.3)/n,0,(i+.3)/n,1);g.stroke();g.globalAlpha=1}
 else if(k==='log'){const n=Math.max(3,Math.round(Lv/4));for(let i=0;i<n;i++){g.strokeStyle=dark;g.beginPath();seg(g,p,0,i/n,1,i/n);g.stroke();g.strokeStyle=lite;g.globalAlpha=.5;g.beginPath();seg(g,p,0,(i+.5)/n,1,(i+.5)/n);g.stroke();g.globalAlpha=1}}
 else if(k==='timber'){g.fillStyle='rgba(120,110,95,.55)';sub(g,p,0,1,0,.22);g.fill();g.strokeStyle='#4a2f1a';g.lineWidth=1.5;g.beginPath();seg(g,p,0,.22,1,.22);seg(g,p,0,.6,1,.6);seg(g,p,0,.97,1,.97);const n=Math.max(2,Math.round(Lu/13));for(let i=0;i<=n;i++)seg(g,p,i/n,.22,i/n,1);for(let i=0;i<n;i++){if(i%2)seg(g,p,i/n,.6,(i+1)/n,.97);else seg(g,p,(i+1)/n,.6,i/n,.97)}g.stroke()}
 else if(k==='east'){g.strokeStyle='#3b2a20';g.lineWidth=1.5;g.beginPath();const n=Math.max(2,Math.round(Lu/12));for(let i=0;i<=n;i++)seg(g,p,i/n,0,i/n,1);seg(g,p,0,.95,1,.95);seg(g,p,0,.16,1,.16);g.stroke();g.fillStyle='#5a4a40';sub(g,p,0,1,0,.15);g.fill()}
 else if(k==='sand'){g.strokeStyle=mul(col,b*.86);g.beginPath();const rows=Math.max(2,Math.round(Lv/7));for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);g.stroke();g.fillStyle='rgba(255,255,255,.12)';sub(g,p,0,1,.9,1);g.fill()}
 else if(k==='tile'){const rows=Math.max(3,Math.round(Lv/3.4)),cols=Math.max(3,Math.round(Lu/3.6));{let sd=Math.round(Lu*11+Lv*5)+3;const rn=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let r=0;r<rows;r++){g.fillStyle='rgba(0,0,0,.14)';sub(g,p,0,1,(r+.72)/rows,(r+1)/rows);g.fill();for(let c=0;c<cols;c++){const v=rn();if(v<.35||v>.75){const s0=(c+(r%2?.5:0))/cols;g.fillStyle=v<.35?`rgba(40,10,0,${.05+v*.25})`:`rgba(255,220,170,${(v-.75)*.45})`;sub(g,p,Math.max(0,s0),Math.min(1,s0+1/cols),r/rows,(r+.75)/rows);g.fill()}}}}g.strokeStyle=dark;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);g.stroke();
  g.globalAlpha=.55;g.beginPath();for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const s=(c+(r%2?.5:0))/cols;if(s>0&&s<1)seg(g,p,s,r/rows,s,(r+.8)/rows)}g.stroke();
  g.strokeStyle=lite;g.globalAlpha=.4;g.beginPath();for(let r=0;r<rows;r++)seg(g,p,0,(r+.2)/rows,1,(r+.2)/rows);g.stroke();g.globalAlpha=1}
 else if(k==='thatch'){let sd=Math.round(Lu*7+Lv*3);const rnd2=()=>{sd=(sd*9301+49297)%233280;return sd/233280};const n=Math.round(Lu*Lv/7);g.lineWidth=.8;
  for(let i=0;i<n;i++){const s=rnd2(),t=rnd2();g.strokeStyle=rnd2()<.5?dark:lite;g.globalAlpha=.7;g.beginPath();seg(g,p,s,t,s+(rnd2()-.5)*.04,Math.min(1,t+.14));g.stroke()}
  g.globalAlpha=.5;g.strokeStyle=dark;g.lineWidth=1.1;g.beginPath();for(let r=1;r<5;r++)seg(g,p,0,r/5,1,r/5);g.stroke();g.globalAlpha=1}
 else if(k==='slate'){const rows=Math.max(3,Math.round(Lv/3.2));g.strokeStyle=dark;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);g.stroke();g.strokeStyle=lite;g.globalAlpha=.5;g.beginPath();const cols=Math.max(3,Math.round(Lu/3));for(let c=1;c<cols;c++)seg(g,p,c/cols,0,c/cols,1);g.stroke();g.globalAlpha=1}
 if(k!=='tile'&&k!=='thatch'&&k!=='slate'){const A=Q(p,.5,0),Bq=Q(p,.5,.4);const gr=g.createLinearGradient(A[0],A[1],Bq[0],Bq[1]);gr.addColorStop(0,'rgba(0,0,0,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;sub(g,p,0,1,0,.4);g.fill()}}
function box3(g,x,y,z,w,d,h,col,tex,topCol,topTex,feat){const c=[x+w/2,y+d/2,z+h/2];
 const fx=[[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],fy=[[x+w,y+d,z],[x,y+d,z],[x,y+d,z+h],[x+w,y+d,z+h]],top=[[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]];
 if(face(g,fx,col,tex,c)&&feat&&feat.x)feat.x(fx);if(face(g,fy,col,tex,c)&&feat&&feat.y)feat.y(fy);if(topCol)face(g,top,topCol,topTex,c);return{fx,fy,top}}
function door(g,f,w,h,s,col){g.fillStyle='#22140a';sub(g,f,s-w/2,s+w/2,0,h);g.fill();g.strokeStyle='#0f0804';g.lineWidth=.9;g.stroke();g.fillStyle='rgba(120,80,40,.6)';sub(g,f,s-w/2+.02,s+w/2-.02,0,h*.9);g.fill();g.strokeStyle='rgba(30,16,6,.8)';g.lineWidth=.6;g.beginPath();seg(g,f,s,0,s,h*.9);g.stroke();if(col){g.fillStyle=col;sub(g,f,s-w/2,s+w/2,h,h+.07);g.fill()}}
function win(g,f,s,px,t0=.45,t1=.75){const w=(px||4.5)/flen(f[0],f[1]);const L=flen(f[0],f[1]);if(L>6){g.fillStyle='rgba(235,225,200,.85)';sub(g,f,s-w/2-.6/L,s+w/2+.6/L,t1,t1+.05);g.fill();g.fillStyle='rgba(60,40,25,.85)';sub(g,f,s-w/2-.5/L,s+w/2+.5/L,t0-.05,t0);g.fill();const sw=w*.42;g.fillStyle='#5a3a22';sub(g,f,s-w/2-sw,s-w/2,t0,t1);g.fill();sub(g,f,s+w/2,s+w/2+sw,t0,t1);g.fill();g.strokeStyle='rgba(20,10,4,.7)';g.lineWidth=.4;g.beginPath();seg(g,f,s-w/2-sw/2,t0,s-w/2-sw/2,t1);seg(g,f,s+w/2+sw/2,t0,s+w/2+sw/2,t1);g.stroke();
  if(((s*97+t0*31)*7|0)%3===0){g.fillStyle='#6a4426';sub(g,f,s-w/2,s+w/2,t0-.08,t0-.02);g.fill();for(let k=0;k<4;k++){g.fillStyle=['#d8384a','#f0d040','#e86aa0','#ffffff'][k];sub(g,f,s-w/2+k*w/4,s-w/2+(k+.6)*w/4,t0-.02,t0+.02);g.fill()}g.fillStyle='#3f7a2e';sub(g,f,s-w/2,s+w/2,t0-.03,t0-.01);g.fill()}}g.fillStyle='#24160c';sub(g,f,s-w/2,s+w/2,t0,t1);g.fill();g.fillStyle='rgba(255,205,120,.5)';sub(g,f,s-w/2,s,t0,(t0+t1)/2);g.fill();g.strokeStyle='rgba(25,14,6,.85)';g.lineWidth=.8;sub(g,f,s-w/2,s+w/2,t0,t1);g.stroke();g.fillStyle='rgba(255,255,255,.25)';sub(g,f,s-w/2-.01,s+w/2+.01,t0-.04,t0);g.fill()}
function gable(g,x,y,z,w,d,rh,ov,col,tex,wcol,axis){const M=axis==='y'?(a,b,c)=>[b,a,c]:(a,b,c)=>[a,b,c];let X=x,Y=y,Wd=w,D=d;if(axis==='y'){X=y;Y=x;Wd=d;D=w}
 const zr=z+rh,ze=z-ov/(D/2)*rh,ex0=X-ov,ex1=X+Wd+ov,ey0=Y-ov,ey1=Y+D+ov,ym=Y+D/2;const c=M(X+Wd/2,Y+D/2,z+rh/3);
 face(g,[M(ex1,ey0,ze),M(ex0,ey0,ze),M(ex0,ym,zr),M(ex1,ym,zr)],col,tex,c);face(g,[M(X,Y+D,z),M(X,Y,z),M(X,ym,zr)],wcol,null,c);
 const e1=[M(X+Wd,Y,z),M(X+Wd,Y+D,z),M(X+Wd,ym,zr)];face(g,e1,wcol,null,c);face(g,[M(ex0,ey1,ze),M(ex1,ey1,ze),M(ex1,ym,zr),M(ex0,ym,zr)],col,tex,c);
 const a=PJ(...M(ex0,ym,zr)),b=PJ(...M(ex1,ym,zr));g.strokeStyle='rgba(255,240,215,.4)';g.lineWidth=1.3;g.beginPath();g.moveTo(a[0],a[1]-.4);g.lineTo(b[0],b[1]-.4);g.stroke();return{e1,M,X,Y,Wd,D,zr,ym}}
function hip(g,x,y,z,w,d,rh,ov,col,tex,up){const ex0=x-ov,ex1=x+w+ov,ey0=y-ov,ey1=y+d+ov,ze=z-ov*.6*rh/Math.max(.3,Math.min(w,d)/2);let r0,r1;
 if(w>=d){r0=[x+d/2,y+d/2,z+rh];r1=[x+w-d/2,y+d/2,z+rh]}else{r0=[x+w/2,y+w/2,z+rh];r1=[x+w/2,y+d-w/2,z+rh]}const c=[x+w/2,y+d/2,z];
 let N,Wf,Sf,E;if(w>=d){N=[[ex1,ey0,ze],[ex0,ey0,ze],r0,r1];Wf=[[ex0,ey0,ze],[ex0,ey1,ze],r0,r0];Sf=[[ex0,ey1,ze],[ex1,ey1,ze],r1,r0];E=[[ex1,ey1,ze],[ex1,ey0,ze],r1,r1]}
 else{N=[[ex1,ey0,ze],[ex0,ey0,ze],r0,r0];Wf=[[ex0,ey0,ze],[ex0,ey1,ze],r1,r0];Sf=[[ex0,ey1,ze],[ex1,ey1,ze],r1,r1];E=[[ex1,ey1,ze],[ex1,ey0,ze],r0,r1]}
 face(g,N,col,tex,c);face(g,Wf,col,tex,c);face(g,E,col,tex,c);face(g,Sf,col,tex,c);
 g.strokeStyle='rgba(255,240,215,.3)';g.lineWidth=1.1;g.beginPath();for(const [a,b] of [[[ex1,ey1,ze],r1],[[ex0,ey1,ze],w>=d?r0:r1],[[ex1,ey0,ze],w>=d?r1:r0]]){const A=PJ(...a),Bp=PJ(...b);g.moveTo(A[0],A[1]);g.lineTo(Bp[0],Bp[1])}g.stroke();
 if(up){g.strokeStyle=mul(col,.7);g.lineWidth=2.2;g.lineCap='round';for(const q of [[ex0,ey1],[ex1,ey1],[ex1,ey0],[ex0,ey0]]){const A=PJ(q[0],q[1],ze),dx=(q[0]-(x+w/2))-(q[1]-(y+d/2));g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(A[0]+Math.sign(dx)*4,A[1],A[0]+Math.sign(dx)*6,A[1]-6);g.stroke()}g.lineCap='butt'}}
function cyl(g,cx,cy,z,r,h,col,tex,topCol){const n=14,c=[cx,cy,z+h/2],pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
 for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];face(g,[[a[0],a[1],z],[b[0],b[1],z],[b[0],b[1],z+h],[a[0],a[1],z+h]],col,tex,c,{ns:1})}
 if(topCol){const s=pts.map(p=>PJ(p[0],p[1],z+h));g.beginPath();g.moveTo(s[0][0],s[0][1]);for(const q of s)g.lineTo(q[0],q[1]);g.closePath();g.fillStyle=mul(topCol,1);g.fill();g.strokeStyle=mul(topCol,.5);g.lineWidth=.7;g.stroke()}}
function cone(g,cx,cy,z,r,h,col,tex){const n=14,c=[cx,cy,z+h/3];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;face(g,[[cx+Math.cos(a)*r,cy+Math.sin(a)*r,z],[cx+Math.cos(b)*r,cy+Math.sin(b)*r,z],[cx,cy,z+h]],col,tex,c,{ns:1})}}
function dome(g,cx,cy,z,r,col){const lat=6,lon=16,R=r*ZS,c=[cx,cy,z];for(let i=0;i<lat;i++){const p0=i/lat*Math.PI/2,p1=(i+1)/lat*Math.PI/2;for(let j=0;j<lon;j++){const a0=j/lon*Math.PI*2,a1=(j+1)/lon*Math.PI*2;
 const pt=(p,a)=>[cx+Math.cos(a)*Math.cos(p)*r,cy+Math.sin(a)*Math.cos(p)*r,z+Math.sin(p)*R*.95];face(g,[pt(p0,a0),pt(p0,a1),pt(p1,a1),pt(p1,a0)],col,null,c,{ns:1})}}
 const t=PJ(cx,cy,z+R*.95);g.strokeStyle='#e8c15a';g.lineWidth=1.6;g.beginPath();g.moveTo(t[0],t[1]);g.lineTo(t[0],t[1]-7);g.stroke();g.fillStyle='#e8c15a';g.beginPath();g.arc(t[0],t[1]-7.5,1.6,0,7);g.fill()}
function banner(g,x,y,z,col,h=18){const p=PJ(x,y,z);g.strokeStyle='#2a1c10';g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],p[1]-h);g.stroke();
 g.fillStyle=col;g.beginPath();g.moveTo(p[0],p[1]-h);g.quadraticCurveTo(p[0]+7,p[1]-h+1,p[0]+13,p[1]-h+3.5);g.quadraticCurveTo(p[0]+7,p[1]-h+6.5,p[0],p[1]-h+8);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.6;g.stroke();
 g.fillStyle='#e8c15a';g.beginPath();g.arc(p[0],p[1]-h-1,1.4,0,7);g.fill()}
function hull(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}up.pop();lo.pop();return lo.concat(up)}
function shadow3(g,x,y,w,d,h){const k=h/ZS,ox=-LV[0]/LV[2]*k*.9,oy=-LV[1]/LV[2]*k*.9;const pts=[];for(const [a,b] of [[x,y],[x+w,y],[x+w,y+d],[x,y+d]]){pts.push(PJ(a,b,0),PJ(a+ox,b+oy,0))}
 const hp=hull(pts);g.fillStyle='rgba(20,15,5,.3)';g.beginPath();g.moveTo(hp[0][0],hp[0][1]);for(const q of hp)g.lineTo(q[0],q[1]);g.closePath();g.fill()}
function merlons(g,x,y,z,w,d,col,tex){const s=.25,m=.14;FNS=true;const list=[];for(let t=.04;t<w-.05;t+=s){list.push([x+t,y]);list.push([x+t,y+d-m])}for(let t=.04+s;t<d-.05;t+=s){list.push([x,y+t]);list.push([x+w-m,y+t])}
 list.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const [a,b] of list)box3(g,a,b,z,m,m,5,col,null,shade(col,.15));FNS=false}
const SP={
 west:{wall:'#efe3c6',wallTex:'timber',big:'#d8c094',bigTex:'stone',stone:'#ccb68c',roof:'#bc5a30',roofTex:'tile',kind:'gable',wood:'#6b4a2c'},
 east:{wall:'#efe9da',wallTex:'east',big:'#ece5d3',bigTex:'east',stone:'#b9b4a6',roof:'#4b5d67',roofTex:'slate',kind:'pagoda',wood:'#5a3a26'},
 mid:{wall:'#dcbf8b',wallTex:'sand',big:'#d6b884',bigTex:'sand',stone:'#ccb689',roof:'#e4cd9c',roofTex:null,kind:'flat',dome:'#3f8f93',wood:'#7a5636'},
 norse:{wall:'#8b6443',wallTex:'log',big:'#806048',bigTex:'plank',stone:'#9a958a',roof:'#9a8650',roofTex:'thatch',kind:'steep',wood:'#5e4129'}};
function sroof(g,st,x,y,z,w,d,rh,ov,axis,wcol){const k=st.kind;
 if(k==='gable')return gable(g,x,y,z,w,d,rh,ov,st.roof,st.roofTex,wcol,axis);
 if(k==='steep'){const r=gable(g,x,y,z,w,d,rh*1.45,ov+.04,st.roof,st.roofTex,wcol,axis);const a=PJ(...r.M(r.X+r.Wd,r.ym,r.zr));g.strokeStyle='#3a2716';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(a[0]-6,a[1]+7);g.lineTo(a[0]+4,a[1]-6);g.moveTo(a[0]+6,a[1]+7);g.lineTo(a[0]-4,a[1]-6);g.stroke();g.lineCap='butt';return r}
 if(k==='pagoda')return hip(g,x,y,z,w,d,rh*.85,ov+.12,st.roof,st.roofTex,true);
 if(k==='yurt')return hip(g,x,y,z,w,d,rh*.75,.03,st.roof,st.roofTex,false);
 merlons(g,x,y,z,w,d,shade(wcol,-.06))}
function hut(g,st,x,y,w,d,h,rh,axis,o={}){const flat=st.kind==='flat';const wc=o.wall||st.wall;box3(g,x,y,0,w,d,h,wc,o.tex||st.wallTex,flat?st.roof:null,null,o.feat);sroof(g,st,x,y,h,w,d,rh,o.ov??.12,axis,wc)}
const ZMX={wire:36,trench:30,btower:140,well:50,pgate:56,tc:150,castle:150,tower:140,palisade:46,wall:56,gate:78,field:10,farmstead:100,storehouse:70,dock:70,pier:50,market:100,temple:170,sentry:100,outpost:80,corral:44,wonder:240,barracks:110,range:110,stable:100,smith:110,workshop:110,house:90};
function model(g,type,sk,col,tier=2,o=-1){let st=tierStyle(sk,tier);if(o===0&&tier>=1&&S&&S.opts&&ROOFS[S.opts.roof]&&st.kind!=='flat')st=Object.assign({},st,ROOFS[S.opts.roof]);const bigO=(feat)=>({wall:st.big,tex:st.bigTex,feat});
 switch(type==='btower'?'tower':type==='factory'||type==='airfield'?'smith':type==='radar'||type==='sam'?'outpost':type==='bunker'||type==='coastgun'?'tower':type==='refinery'||type==='powerplant'?'smith':type==='station'?'storehouse':type){
 case 'well':{shadow3(g,.1,.1,.8,.8,30);cyl(g,.5,.5,0,.36,8,'#a09a8e','stone','#2c4a66');FNS=true;box3(g,.16,.46,0,.07,.07,24,'#6b4a2c',null,'#7a5634');box3(g,.78,.46,0,.07,.07,24,'#6b4a2c',null,'#7a5634');FNS=false;box3(g,.08,.34,24,.86,.32,4,'#7a4a2c','thatch','#9a6a3a');break}
 case 'house':{shadow3(g,.3,.35,1.4,1.3,40);hut(g,st,.3,.35,1.4,1.3,20,16,'x',{feat:{y:f=>{door(g,f,.2,.62,.3,col);win(g,f,.72)},x:f=>win(g,f,.5)}});
  if(st.kind==='flat'){box3(g,.45,.5,20,.6,.55,10,st.wall,st.wallTex,st.roof,null,{x:f=>win(g,f,.5,3.5,.3,.7)});merlons(g,.45,.5,30,.6,.55,st.wall)}else box3(g,1.2,.55,26,.18,.18,16,st.stone,'stone',shade(st.stone,-.2));break}
 case 'tc':{shadow3(g,.25,.25,3.5,3.5,90);hut(g,st,.25,.25,3.5,3.5,24,16,'x',bigO({y:f=>{door(g,f,.13,.62,.5,col);for(const s of [.16,.3,.7,.84])win(g,f,s,4)},x:f=>{for(const s of [.18,.39,.61,.82])win(g,f,s,4)}}));
  const kz=st.kind==='flat'?24:30;box3(g,1.3,1.3,kz,1.4,1.4,62-kz+12,st.big,st.bigTex,st.kind==='flat'?st.roof:null,null,{y:f=>{win(g,f,.35,5,.45,.75);win(g,f,.65,5,.45,.75)},x:f=>{win(g,f,.5,5,.45,.75)}});
  if(st.kind==='flat'){merlons(g,1.3,1.3,74,1.4,1.4,st.big);dome(g,2,2,74,.5,st.dome);banner(g,2.7,2.7,79,col,20)}else{sroof(g,st,1.3,1.3,74,1.4,1.4,20,.12,'y',st.big);banner(g,2,2,74+(st.kind==='steep'?30:21),col,20)}
  for(const [a,b] of [[.25,3.75],[3.75,3.75]]){const p=PJ(a,b,0);g.fillStyle='#4a3a2a';g.fillRect(p[0]-2,p[1]-8,4,8)}break}
 case 'farmstead':{shadow3(g,.3,.3,1.4,1.4,50);hut(g,st,.3,.3,1.4,1.4,28,18,'x',{feat:{y:f=>door(g,f,.2,.6,.5,col),x:f=>win(g,f,.5)}});
  const c=PJ(1,1.72,22);g.save();g.translate(c[0],c[1]);for(let a=0;a<4;a++){g.save();g.rotate(a*Math.PI/2+.35);g.fillStyle='#efe5c8';g.fillRect(3,-3.2,20,6.4);g.strokeStyle='#5a4028';g.lineWidth=1;g.strokeRect(3,-3.2,20,6.4);g.beginPath();for(let k=1;k<4;k++){g.moveTo(3+k*5,-3.2);g.lineTo(3+k*5,3.2)}g.stroke();g.strokeStyle='#4a3020';g.lineWidth=1.6;g.beginPath();g.moveTo(0,0);g.lineTo(24,0);g.stroke();g.restore()}g.fillStyle='#3a2716';g.beginPath();g.arc(0,0,2.6,0,7);g.fill();g.restore();
  box3(g,.5,1.75,0,.25,.25,6,'#c9b27a','plank','#e0cc90');box3(g,.85,1.78,0,.22,.22,5,'#c9b27a','plank','#e0cc90');break}
case 'storehouse':{shadow3(g,.25,.25,1.5,1.1,40);for(const [a,b] of [[.3,.3],[1.55,.3]])box3(g,a,b,0,.1,.1,18,st.wood,'plank',st.wood);box3(g,.25,.25,0,1.5,.4,18,st.wall,st.wallTex,null);
  for(const [a,b] of [[.3,1.2],[1.55,1.2]])box3(g,a,b,0,.1,.1,18,st.wood,'plank',st.wood);st.kind==='flat'?box3(g,.2,.2,18,1.6,1.15,3,st.roof,null,st.roof):sroof(g,st,.25,.25,18,1.5,1.05,12,.1,'x',st.wall);
  box3(g,.25,1.45,0,.85,.36,8,'#7a5230','log','#c49a64');box3(g,.35,1.5,8,.6,.28,5,'#7a5230','log','#c49a64');cone(g,1.45,1.62,0,.3,11,'#e2b632');cone(g,1.72,1.3,0,.26,9,'#a29e96');break}
 case 'barracks':{shadow3(g,.25,.35,2.5,1.7,60);hut(g,st,.25,.35,2.5,1.7,28,18,'x',bigO({y:f=>{door(g,f,.14,.62,.5,col);win(g,f,.18);win(g,f,.82)},x:f=>{win(g,f,.3);win(g,f,.7)}}));
  for(let k=0;k<4;k++){const a=PJ(.6+k*.28,2.55,0);g.strokeStyle='#5a3b22';g.lineWidth=1.3;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0]+1,a[1]-22);g.stroke();g.fillStyle='#cfd3d8';g.beginPath();g.moveTo(a[0]+1,a[1]-26);g.lineTo(a[0]+2.6,a[1]-21);g.lineTo(a[0]-.6,a[1]-21);g.fill()}
  box3(g,.5,2.5,0,1.2,.08,10,st.wood,'plank',st.wood);banner(g,2.8,2.6,0,col,44);break}
 case 'range':{shadow3(g,.3,.25,1.5,2.4,56);hut(g,st,.3,.25,1.5,2.4,26,16,'y',bigO({x:f=>{door(g,f,.14,.6,.5,col);win(g,f,.2);win(g,f,.8)},y:f=>win(g,f,.5)}));
  for(const yy of [.9,2.1]){const p=PJ(2.55,yy,0);g.strokeStyle='#5a3b22';g.lineWidth=1.4;g.beginPath();g.moveTo(p[0]-4,p[1]);g.lineTo(p[0],p[1]-16);g.lineTo(p[0]+4,p[1]);g.stroke();
   g.fillStyle='#d8c07a';g.beginPath();g.ellipse(p[0],p[1]-16,7,8,0,0,7);g.fill();g.strokeStyle='#8a6a30';g.lineWidth=.8;g.stroke();g.fillStyle='#c0392b';g.beginPath();g.ellipse(p[0],p[1]-16,4.4,5,0,0,7);g.fill();g.fillStyle='#f3e8c8';g.beginPath();g.ellipse(p[0],p[1]-16,2.4,2.8,0,0,7);g.fill();g.fillStyle='#c0392b';g.beginPath();g.ellipse(p[0],p[1]-16,1,1.2,0,0,7);g.fill()}
  banner(g,2.8,2.85,0,col,40);break}
 case 'stable':{shadow3(g,.25,.3,2.5,1.4,48);hut(g,st,.25,.3,2.5,1.4,22,16,'x',{feat:{y:f=>{for(const s of [.2,.5,.8])door(g,f,.13,.6,s,null)},x:f=>win(g,f,.5)}});
  for(let k=0;k<=5;k++){const x=.3+k*.5;box3(g,x,2.55,0,.07,.07,10,st.wood,null,st.wood)}const a=PJ(.3,2.58,7),b=PJ(2.8,2.58,7),a2=PJ(.3,2.58,3.5),b2=PJ(2.8,2.58,3.5);g.strokeStyle=st.wood;g.lineWidth=1.5;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(a2[0],a2[1]);g.lineTo(b2[0],b2[1]);g.stroke();
  box3(g,2.3,1.9,0,.35,.3,8,'#cdb26a','thatch','#dcc27a');banner(g,.2,2.8,0,col,36);break}
 case 'smith':{shadow3(g,.4,.4,2.1,2.0,60);hut(g,st,.4,.4,2.1,2.0,24,18,'x',bigO({y:f=>{door(g,f,.16,.62,.4,col);win(g,f,.78)},x:f=>{const w0=4/flen(f[0],f[1]);g.fillStyle='#ff9a3a';sub(g,f,.5-w0,.5+w0,.15,.5);g.fill();g.strokeStyle='#2a160a';g.stroke()}}));
  box3(g,1.95,.6,20,.32,.32,30,st.stone,'stone',shade(st.stone,-.3));const sm=PJ(2.1,.76,52);for(let k=0;k<3;k++){g.fillStyle=`rgba(110,105,100,${.35-k*.09})`;g.beginPath();g.arc(sm[0]+k*4,sm[1]-k*7,3+k*2,0,7);g.fill()}
  const an=PJ(2.75,2.4,0);g.fillStyle='#3a3a3e';g.fillRect(an[0]-6,an[1]-8,12,3);g.fillRect(an[0]-2,an[1]-5,4,4);g.fillRect(an[0]-4,an[1]-1.5,8,1.5);break}
 case 'workshop':{shadow3(g,.3,.3,2.3,1.9,64);hut(g,st,.3,.3,2.3,1.9,30,20,'x',bigO({y:f=>door(g,f,.32,.75,.55,col),x:f=>win(g,f,.5)}));
  const w0=PJ(.7,2.5,10);g.strokeStyle='#4a3020';g.lineWidth=2.2;g.beginPath();g.ellipse(w0[0],w0[1],9,10,0,0,7);g.stroke();g.lineWidth=1.2;g.beginPath();for(let a=0;a<4;a++){g.moveTo(w0[0]+Math.cos(a*.8)*9,w0[1]+Math.sin(a*.8)*10);g.lineTo(w0[0]-Math.cos(a*.8)*9,w0[1]-Math.sin(a*.8)*10)}g.stroke();
  box3(g,1.5,2.4,0,.9,.35,6,st.wood,'log',shade(st.wood,.2));banner(g,2.75,2.6,0,col,40);break}
 case 'castle':{shadow3(g,0,0,4,4,110);const sc=st.stone,wt=.42,wh=32,stx=sk==='mid'?'sand':'stone';
  const tower=(x,y)=>{if(sk==='west'||sk==='norse'){cyl(g,x,y,0,.5,46,sc,stx,shade(sc,-.1));cone(g,x,y,46,.6,sk==='west'?28:34,st.roof,st.roofTex)}
   else if(sk==='east'){box3(g,x-.45,y-.45,0,.9,.9,44,st.big,'east',null);hip(g,x-.45,y-.45,44,.9,.9,14,.22,st.roof,'slate',true)}
   else{box3(g,x-.45,y-.45,0,.9,.9,46,sc,'sand',sc);merlons(g,x-.45,y-.45,46,.9,.9,sc);dome(g,x,y,46,.32,st.dome)}};
  tower(.45,.45);box3(g,.45,.2,0,3.1,wt,wh,sc,stx,shade(sc,.08));merlons(g,.45,.2,wh,3.1,wt,sc);box3(g,.2,.45,0,wt,3.1,wh,sc,stx,shade(sc,.08));merlons(g,.2,.45,wh,wt,3.1,sc);
  box3(g,1.3,1.3,0,1.4,1.4,64,st.big,st.bigTex,st.kind==='flat'?st.roof:null,null,{y:f=>{win(g,f,.35,4,.6,.8);win(g,f,.65,4,.6,.8)},x:f=>win(g,f,.5,4,.6,.8)});
  if(st.kind==='flat'){merlons(g,1.3,1.3,64,1.4,1.4,st.big);dome(g,2,2,64,.5,st.dome)}else sroof(g,st,1.3,1.3,64,1.4,1.4,22,.1,'x',st.big);
  tower(3.55,.45);tower(.45,3.55);
  box3(g,3.38,.45,0,wt,3.1,wh,sc,stx,shade(sc,.08));merlons(g,3.38,.45,wh,wt,3.1,sc);
  box3(g,.45,3.38,0,3.1,wt,wh,sc,stx,shade(sc,.08),null,{y:f=>{door(g,f,.14,.72,.5,col)}});merlons(g,.45,3.38,wh,3.1,wt,sc);
  tower(3.55,3.55);banner(g,2,2,sk==='mid'?82:94,col,24);banner(g,3.55,3.55,sk==='east'?60:sk==='mid'?68:76,col,16);banner(g,.45,3.55,sk==='east'?60:sk==='mid'?68:76,col,16);break}
 case 'tower':{shadow3(g,.15,.15,.7,.7,80);const sc=st.stone;
  if(sk==='west'){box3(g,.17,.17,0,.66,.66,54,sc,'stone',null,null,{y:f=>{win(g,f,.5,3,.55,.75);door(g,f,.3,.3,.5,null)},x:f=>win(g,f,.5,3,.55,.75)});hip(g,.17,.17,54,.66,.66,22,.1,st.roof,'tile')}
  else if(sk==='east'){box3(g,.2,.2,0,.6,.6,34,st.big,'east',null,null,{y:f=>win(g,f,.5,3)});hip(g,.2,.2,34,.6,.6,10,.18,st.roof,'slate',true);box3(g,.26,.26,40,.48,.48,16,st.big,'east',null);hip(g,.26,.26,56,.48,.48,12,.16,st.roof,'slate',true)}
  else if(sk==='mid'){box3(g,.18,.18,0,.64,.64,54,sc,'sand',sc,null,{y:f=>win(g,f,.5,3,.6,.8),x:f=>win(g,f,.5,3,.6,.8)});merlons(g,.18,.18,54,.64,.64,sc);dome(g,.5,.5,54,.24,st.dome)}
  else{box3(g,.18,.18,0,.64,.64,50,st.big,'plank',null,null,{y:f=>win(g,f,.5,3,.6,.8)});hip(g,.18,.18,50,.64,.64,28,.08,st.roof,'thatch')}
  banner(g,.5,.5,sk==='east'?70:sk==='mid'?68:sk==='norse'?78:76,col,14);break}
 case 'palisade':{shadow3(g,.1,.1,.8,.8,24);const ps=[];for(const a of [.14,.38,.62,.86])for(const b of [.14,.38,.62,.86])ps.push([a,b]);FNS=true;ps.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);
  for(const [a,b] of ps){const hh=22+Math.round((a*31+b*17)%3)*2;box3(g,a-.1,b-.1,0,.2,.2,hh,'#8a6239','pwood',null);hip(g,a-.1,b-.1,hh,.2,.2,7,0,'#a07648',null)}FNS=false;break}
 case 'wall':{shadow3(g,0,0,1,1,30);box3(g,0,0,0,1,1,26,st.stone,sk==='mid'?'sand':'stone',shade(st.stone,.1));merlons(g,0,0,26,1,1,st.stone);break}
 case 'gate':{shadow3(g,0,0,1,1,36);box3(g,0,0,0,1,1,30,st.stone,sk==='mid'?'sand':'stone',shade(st.stone,.1),null,{x:f=>door(g,f,.5,.7,.5,col),y:f=>door(g,f,.5,.7,.5,col)});merlons(g,0,0,30,1,1,st.stone);banner(g,.5,.5,35,col,12);break}

 case 'corral':{const posts=[];for(let k=0;k<=4;k++){posts.push([.15+k*.425,.15],[.15+k*.425,1.85]);if(k>0&&k<4)posts.push([.15,.15+k*.425],[1.85,.15+k*.425])}posts.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);FNS=true;
  const rail=(a,b,z)=>{const p=PJ(...a,z),q=PJ(...b,z);g.strokeStyle='#6b4a2c';g.lineWidth=1.6;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};
  rail([.15,.15],[1.85,.15],8);rail([.15,.15],[.15,1.85],8);rail([.15,.15],[1.85,.15],4);rail([.15,.15],[.15,1.85],4);
  for(const [a,b] of posts)box3(g,a-.04,b-.04,0,.08,.08,11,'#7a5634',null,'#9a7448');box3(g,.9,.6,0,.5,.22,5,'#6b4a2c','plank','#5a7ab0');box3(g,.4,1.1,0,.35,.3,7,'#cdb26a','thatch','#dcc27a');
  rail([1.85,.15],[1.85,1.85],8);rail([.15,1.85],[1.85,1.85],8);rail([1.85,.15],[1.85,1.85],4);rail([.15,1.85],[1.85,1.85],4);FNS=false;break}
 case 'pier':{const deck='#8a6440';FNS=true;for(const [a,b] of [[.1,.1],[1.9,.1],[.1,1.9],[1.9,1.9]])box3(g,a-.06,b-.06,-6,.12,.12,12,'#5a4028');box3(g,0,0,5,2,2,2,deck);box3(g,1.3,.15,7,.5,.5,9,'#7a5a3a');break}
 case 'dock':{const deck='#8a6440';FNS=true;for(const [a,b] of [[.1,.1],[1.9,.1],[.1,1.9],[1.9,1.9],[1,.1],[.1,1],[1.9,1],[1,1.9]])box3(g,a-.06,b-.06,-6,.12,.12,12,'#5a3e26',null,null);FNS=false;
  box3(g,0,0,4,2,2,3,deck,'plank',deck,'plank');box3(g,.2,.2,7,.7,.7,14,st.wall,st.wallTex,st.kind==='flat'?st.roof:null);if(st.kind!=='flat')sroof(g,st,.2,.2,21,.7,.7,9,.06,'x',st.wall);
  const c=PJ(1.6,1.5,7),t=PJ(1.6,1.5,40);g.strokeStyle='#4a3020';g.lineWidth=2;g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(t[0],t[1]);g.lineTo(t[0]-16,t[1]+6);g.stroke();g.lineWidth=.8;g.beginPath();g.moveTo(t[0]-16,t[1]+6);g.lineTo(t[0]-16,t[1]+20);g.stroke();
  box3(g,1.2,1.3,7,.3,.25,5,'#7a5230','plank','#9a7040');banner(g,1.9,1.9,7,col,22);break}
 case 'market':{shadow3(g,.2,.2,2.6,2.6,30);box3(g,.1,.1,0,2.8,2.8,2,'#a89a84','stone','#b8ab94','stone');
  const stall=(x,y,c1)=>{FNS=true;for(const [a,b] of [[x,y],[x+.8,y],[x,y+.8],[x+.8,y+.8]])box3(g,a,b,2,.07,.07,16,st.wood,null,st.wood);FNS=false;
   box3(g,x+.05,y+.5,2,.75,.3,6,'#8a6440','plank','#a88050');gable(g,x-.05,y-.05,18,.95,.95,7,.06,c1,null,c1,'x');
   const p=PJ(x+.3,y+.65,8);g.fillStyle='#d04040';g.beginPath();g.arc(p[0],p[1],1.6,0,7);g.fill();g.fillStyle='#e8c040';g.beginPath();g.arc(p[0]+3,p[1]+1,1.6,0,7);g.fill();g.fillStyle='#6fa040';g.beginPath();g.arc(p[0]+5.5,p[1]+2,1.6,0,7);g.fill()};
  stall(.3,.3,'#b23a3a');stall(1.6,.3,'#d9b13a');stall(.3,1.6,'#3a6ab2');stall(1.6,1.6,col);box3(g,1.3,1.35,2,.35,.35,8,'#7a5230','plank','#c49a64');banner(g,2.85,2.85,2,col,30);break}
 case 'temple':{if(sk==='west'){shadow3(g,.3,.6,2.4,1.6,90);hut(g,st,.3,.6,2.0,1.6,30,20,'x',{wall:st.stone,tex:'stone',feat:{y:f=>{for(const s of [.25,.5,.75])win(g,f,s,4,.4,.85)},x:f=>{door(g,f,.24,.6,.5,col);win(g,f,.5,6,.7,.92)}}});
   box3(g,2.25,.75,0,.7,.7,74,st.stone,'stone',null,null,{y:f=>{win(g,f,.5,4,.75,.92)},x:f=>{door(g,f,.4,.35,.5,null);win(g,f,.5,4,.75,.92)}});hip(g,2.25,.75,74,.7,.7,34,.06,st.roof,'tile');
   const tp=PJ(2.6,1.1,108);g.strokeStyle='#e8c15a';g.lineWidth=1.6;g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0],tp[1]-10);g.moveTo(tp[0]-3,tp[1]-7);g.lineTo(tp[0]+3,tp[1]-7);g.stroke()}
  else if(sk==='mid'){shadow3(g,.3,.3,2.4,2.4,80);box3(g,.3,.3,0,2.4,2.4,30,st.wall,st.wallTex,st.roof,null,{y:f=>{door(g,f,.18,.7,.5,col);win(g,f,.2,4);win(g,f,.8,4)},x:f=>{win(g,f,.3,4);win(g,f,.7,4)}});merlons(g,.3,.3,30,2.4,2.4,st.wall);
   cyl(g,1.5,1.5,30,.75,10,st.wall,'sand',st.wall);dome(g,1.5,1.5,40,.75,st.dome);cyl(g,2.55,2.55,0,.18,84,st.wall,'sand',st.wall);dome(g,2.55,2.55,84,.2,st.dome)}
  else if(sk==='east'){shadow3(g,.4,.4,2.2,2.2,100);box3(g,.3,.3,0,2.4,2.4,4,st.stone,'stone',st.stone,'stone');let z=4;for(const [i,s] of [[0,1.8],[1,1.4],[2,1.0]]){const o0=1.5-s/2;box3(g,o0,o0,z,s,s,20-i*3,st.big,'east',null,null,i===0?{y:f=>door(g,f,.22,.6,.5,col)}:null);z+=20-i*3;hip(g,o0,o0,z,s,s,10,.28,st.roof,'slate',true);z+=6}
   const tp=PJ(1.5,1.5,z+6);g.strokeStyle='#c9a24a';g.lineWidth=1.8;g.beginPath();g.moveTo(tp[0],tp[1]+6);g.lineTo(tp[0],tp[1]-12);g.stroke()}
  else{shadow3(g,.4,.4,2.2,2.2,110);hut(g,st,.4,.4,2.2,2.2,22,22,'x',{wall:st.big,tex:'plank',feat:{y:f=>door(g,f,.2,.65,.5,col),x:f=>win(g,f,.5)}});box3(g,1.05,1.05,40,.9,.9,16,st.big,'plank',null);hip(g,1.05,1.05,56,.9,.9,22,.12,st.roof,'thatch');
   const tp=PJ(1.5,1.5,78);g.strokeStyle='#3a2716';g.lineWidth=1.8;g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0],tp[1]-14);g.stroke()}
  break}
 case 'trench':{shadow3(g,.04,.04,.92,.92,9);box3(g,.1,.1,0,.8,.8,2,'#4a3a28',null,'#2e241a');for(const [a,b,w,d] of [[.03,.03,.94,.15],[.03,.2,.15,.6],[.82,.2,.15,.6],[.03,.82,.94,.15]]){box3(g,a,b,0,w,d,6,'#a8926a','psand','#bca67c');box3(g,a+.02,b+.02,6,w-.04,d-.04,4,'#9c8660','psand','#b29c72')}break}
case 'sentry':{shadow3(g,.2,.2,.6,.6,60);FNS=true;for(const [a,b] of [[.2,.2],[.72,.2],[.2,.72],[.72,.72]])box3(g,a,b,0,.08,.08,40,st.wood,null,st.wood);FNS=false;
  box3(g,.12,.12,40,.76,.76,4,st.wood,'plank',st.wood,'plank');box3(g,.15,.15,44,.7,.7,12,st.wood,'plank',null,null,{y:f=>win(g,f,.5,4,.3,.7)});hip(g,.12,.12,56,.76,.76,14,.06,st.roof,st.roofTex||'tile');banner(g,.5,.5,70,col,12);break}
 case 'outpost':{shadow3(g,.3,.3,.4,.4,40);box3(g,.4,.4,0,.2,.2,40,st.wood,'plank',st.wood);box3(g,.25,.25,40,.5,.5,3,st.wood,'plank',st.wood,'plank');
  const p=PJ(.5,.5,46);g.fillStyle='#ffb040';g.beginPath();g.moveTo(p[0]-4,p[1]);g.quadraticCurveTo(p[0],p[1]-14,p[0]+4,p[1]);g.fill();g.fillStyle='#fff0a0';g.beginPath();g.moveTo(p[0]-2,p[1]);g.quadraticCurveTo(p[0],p[1]-7,p[0]+2,p[1]);g.fill();banner(g,.3,.7,43,col,14);break}
 case 'wonder':{shadow3(g,.3,.3,4.4,4.4,200);
  if(sk==='west'){box3(g,.2,.2,0,4.6,4.6,3,st.stone,'stone',st.stone,'stone');hut(g,st,.6,1.4,3.2,2.2,52,30,'x',{wall:st.stone,tex:'stone',feat:{y:f=>{for(const s of [.15,.32,.5,.68,.85])win(g,f,s,5,.35,.8)}}});
   hut(g,st,1.5,.6,1.2,3.8,46,26,'y',{wall:st.stone,tex:'stone',feat:{y:f=>{door(g,f,.4,.55,.5,col);win(g,f,.5,9,.65,.9)}}});
   for(const yy of [.9,3.1]){box3(g,3.75,yy,0,.9,.9,110,st.stone,'stone',null,null,{x:f=>{win(g,f,.5,4,.5,.62);win(g,f,.5,4,.75,.88)},y:f=>win(g,f,.5,4,.75,.88)});hip(g,3.75,yy,110,.9,.9,44,.06,st.roof,'tile')}
   box3(g,3.75,1.8,0,.9,1.3,64,st.stone,'stone',null,null,{x:f=>{door(g,f,.32,.4,.5,col);const c=Q(f,.5,.72);g.fillStyle='#3a5a9a';g.beginPath();g.arc(c[0],c[1],7,0,7);g.fill();g.strokeStyle='#e8c15a';g.lineWidth=1.2;g.stroke();for(let a=0;a<8;a++){g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0]+Math.cos(a*.785)*7,c[1]+Math.sin(a*.785)*7);g.stroke()}}});gable(g,3.75,1.8,64,.9,1.3,20,.06,st.roof,'tile',st.stone,'y');banner(g,4.2,1.35,154,col,24)}
  else if(sk==='mid'){box3(g,.3,.3,0,4.4,4.4,44,st.wall,st.wallTex,st.roof,null,{y:f=>{door(g,f,.14,.7,.5,col);for(const s of [.18,.32,.68,.82])win(g,f,s,5,.4,.8)},x:f=>{for(const s of [.2,.4,.6,.8])win(g,f,s,5,.4,.8)}});merlons(g,.3,.3,44,4.4,4.4,st.wall);
   for(const [a,b] of [[.6,.6],[4.4,.6],[.6,4.4]])cyl(g,a,b,0,.28,120,st.wall,'sand',st.wall);cyl(g,2.5,2.5,44,1.4,24,st.wall,'sand',st.wall);dome(g,2.5,2.5,68,1.4,st.dome);
   cyl(g,4.4,4.4,0,.28,120,st.wall,'sand',st.wall);for(const [a,b] of [[.6,.6],[4.4,.6],[.6,4.4],[4.4,4.4]])dome(g,a,b,120,.3,st.dome)}
  else if(sk==='east'){box3(g,.2,.2,0,4.6,4.6,5,st.stone,'stone',st.stone,'stone');let z=5;for(let i=0;i<5;i++){const s=3.4-i*.55,o0=2.5-s/2;box3(g,o0,o0,z,s,s,26-i*3,st.big,'east',null,null,i===0?{y:f=>door(g,f,.2,.6,.5,col),x:f=>win(g,f,.5,6)}:{y:f=>win(g,f,.5,5),x:f=>win(g,f,.5,5)});z+=26-i*3;hip(g,o0,o0,z,s,s,12,.32,st.roof,'slate',true);z+=7}
   const tp=PJ(2.5,2.5,z+8);g.strokeStyle='#d8b04a';g.lineWidth=2.4;g.beginPath();g.moveTo(tp[0],tp[1]+8);g.lineTo(tp[0],tp[1]-18);g.stroke();for(let k=0;k<4;k++){g.beginPath();g.arc(tp[0],tp[1]-k*5,2.4,0,7);g.stroke()}}
  else{hut(g,st,.4,1.3,4.2,2.4,42,46,'x',{wall:st.big,tex:'plank',feat:{y:f=>{door(g,f,.12,.6,.5,col);for(const s of [.2,.35,.65,.8])win(g,f,s,5)},x:f=>door(g,f,.3,.6,.5,null)}});
   hut(g,st,1.7,.3,1.6,4.4,34,36,'y',{wall:st.big,tex:'plank'});box3(g,2.2,2.2,60,.6,.6,40,st.big,'plank',null);hip(g,2.2,2.2,100,.6,.6,40,.1,st.roof,'thatch');banner(g,2.5,2.5,150,col,22)}
  break}
 }}
function makeBSprite(type,sk,o,tier,mask,civ){CUR_CIV=civ||(typeof P!=='undefined'&&P&&P[o]?P[o].civ:null);const d=B[type],w=d.w,h=d.h,zm=ZMX[type]||100,pad=22,sc=2.5;const c=document.createElement('canvas');
 c.width=Math.ceil(((w+h)*HW+pad*2+40)*sc);c.height=Math.ceil(((w+h)*HH+zm+pad*2)*sc);const g=c.getContext('2d');g.scale(sc,sc);c.ox=h*HW+pad;c.oy=zm+pad;c.sc=sc;g.translate(c.ox,c.oy);
 if(B[type].wall){const mk=mask||0;wallModel(g,type,sk,PCOL[o],tier,mk);return mk?c:defineEdges(c,2,'#1c120a')}model(g,type,sk,PCOL[o],tier,o);civDeco(g,type,tierStyle(sk,tier),PCOL[o]);if(tier>=3&&!B[type].wall&&!B[type].flat&&B[type].w>=2)royalTrim(g,type,PCOL[o]);if(tier===0&&!B[type].wall&&!B[type].flat&&B[type].w>=2&&type!=='dock')rusticBits(g,type);else if(!B[type].wall&&!B[type].flat&&B[type].w>=2&&!['dock','wonder','castle','tower','sentry','gate','field'].includes(type)&&typeof SETS!=='undefined'&&SETS.gfx>0)yardProps(g,type,B[type].w,B[type].h);defineEdges(c,2,'#1c120a');return typeof SETS!=='undefined'&&SETS.gfx>0?grainPass(lightPass(c,{k:4,rim:.12,sh:.07,top:.04,bot:.1,sat:1.08}),{fine:.06,med:.07,grime:.14,sc:3,streak:.35}):c}
const eraOf=o=>{const ph=typeof P!=='undefined'&&P&&P[o]?P[o].phase||0:0;return ph>=8?'e3':ph>=6?'e2':ph>=4?'e1':''};
function bSprite(type,sk,o,tier=2,mask,civ){const cv=civ||(typeof P!=='undefined'&&P&&P[o]?P[o].civ:'');const er=civ?'':eraOf(o);const k=type+'|'+sk+'|'+o+'|'+tier+'|'+cv+'|'+er+(mask!=null?'|m'+mask:'');let c=sprC.get(k);if(!c){const a=mask==null&&typeof artBld==='function'?artBld(type,sk,o,cv,er):null;if(a&&a!=='wait')c=a;else{WERA=er;try{c=makeBSprite(type,sk,o,tier,mask,cv)}finally{WERA=''}if(a==='wait')c.artMiss=1}sprC.set(k,c)}return c}
const treeV=[],resV={2:[],3:[],4:[]};
/* lighting pass: rim light from the top-left, core shadow on the bottom-right, ambient occlusion toward the feet, a touch more colour */
function lightPass(c,o={}){const w=c.width,h=c.height;if(!w||!h)return c;const g=c.getContext('2d',{willReadFrequently:true});const id=g.getImageData(0,0,w,h),d=id.data;
 const k=o.k||3,rim=o.rim??.2,sh=o.sh??.16,top=o.top??.06,bot=o.bot??.16,sat=o.sat??1.1;let y0=h,y1=0;for(let y=0;y<h;y++){const r=y*w*4;for(let x=0;x<w;x++)if(d[r+x*4+3]>200){if(y<y0)y0=y;y1=y;break}}if(y1<=y0)return c;
 const A=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[(y*w+x)*4+3];const inv=1/(y1-y0);
 for(let y=y0;y<=y1;y++){const gy=1+top-(top+bot)*(y-y0)*inv;for(let x=0;x<w;x++){const o4=(y*w+x)*4;if(d[o4+3]<200)continue;let f=gy;
  if(A(x-k,y-k)<60||A(x-k,y)<60&&A(x,y-k)<60)f+=rim;else if(A(x+k,y+k)<60)f-=sh;
  let r=d[o4],gg=d[o4+1],b=d[o4+2];const l=.3*r+.59*gg+.11*b;r=l+(r-l)*sat;gg=l+(gg-l)*sat;b=l+(b-l)*sat;d[o4]=r*f;d[o4+1]=gg*f;d[o4+2]=b*f}}
 g.putImageData(id,0,0);return c}
/* detailed trees: many lit leaf clumps, bark, roots; pines with needle fringes */
function paintTree(g,v){const R=mulberry(700+v*31);g.fillStyle='rgba(8,18,0,.34)';g.beginPath();g.ellipse(24,51,15,5.2,0,0,7);g.fill();
 if(v<4){const base=['#2f6b2a','#3a7a2e','#2b6230','#44802f'][v];const cx=22,cy=24+(v&1),rx=14.5+(v===3?1.5:0),ry=13.5;
  // trunk with bark and roots
  g.fillStyle='#4a3019';g.beginPath();g.moveTo(19,52);g.quadraticCurveTo(20.5,42,20.6,30);g.lineTo(24.4,30);g.quadraticCurveTo(24.8,42,27,52);g.closePath();g.fill();
  g.fillStyle='#6a4a2a';g.beginPath();g.moveTo(19.6,52);g.quadraticCurveTo(21,42,21.2,30);g.lineTo(22.6,30);g.quadraticCurveTo(22.4,42,22,52);g.closePath();g.fill();
  g.strokeStyle='#2e1c0c';g.lineWidth=.45;for(let k=0;k<7;k++){const y=33+k*2.7;g.beginPath();g.moveTo(21+R()*1.5,y);g.lineTo(21.6+R()*2.5,y+1.8);g.stroke()}
  g.fillStyle='#4a3019';g.beginPath();g.moveTo(16,52);g.quadraticCurveTo(19,49.5,20.5,47);g.lineTo(21.5,51);g.fill();g.beginPath();g.moveTo(29.5,52);g.quadraticCurveTo(26,49.5,25,47);g.lineTo(24.5,51);g.fill();
  g.strokeStyle='#4a3019';g.lineWidth=1.3;g.lineCap='round';for(const [a,l] of [[-2.3,8],[-.7,8],[-1.6,7]]){g.beginPath();g.moveTo(22.5,32);g.lineTo(22.5+Math.cos(a)*l,32+Math.sin(a)*l);g.stroke()}
  // canopy: dark mass, then lit clumps back to front, then sunlit specks
  const cl=[];for(let k=0;k<64;k++){const a=R()*Math.PI*2,r=Math.sqrt(R());const x=cx+Math.cos(a)*rx*r*.92,y=cy+Math.sin(a)*ry*r*.9;cl.push([x,y,2.6+R()*2.6])}
  cl.sort((p,q)=>p[1]-q[1]);g.fillStyle=shade(base,-.42);for(const [x,y,r] of cl){g.beginPath();g.arc(x+.6,y+1.2,r+1,0,7);g.fill()}
  for(const [x,y,r] of cl){const l=clamp(.5-((x-cx)/rx)*.38-((y-cy)/ry)*.42,0,1);g.fillStyle=shade(base,-.34+l*.58);g.beginPath();g.arc(x,y,r,0,7);g.fill();
   g.fillStyle=shade(base,-.1+l*.6);g.beginPath();g.arc(x-r*.32,y-r*.36,r*.48,0,7);g.fill()}
  for(let k=0;k<26;k++){const a=R()*Math.PI*2,r=Math.sqrt(R());const x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;const l=.5-((x-cx)/rx)*.5-((y-cy)/ry)*.5;if(l<.45)continue;g.fillStyle=shade(base,.38+l*.2);g.fillRect(x,y,.9,.9)}
}
 else{const base=v===4?'#24553a':'#2c5f3c';g.fillStyle='#3e2814';g.beginPath();g.moveTo(20.4,52);g.lineTo(21.4,38);g.lineTo(23,38);g.lineTo(24,52);g.fill();g.fillStyle='#5a3c22';g.fillRect(21,40,1,12);
  for(let k=0;k<5;k++){const yy=7+k*7.6,ww=5+k*3.9,yb=yy+10;
   const pts=[[22,yy-6]];const n=7;for(let j=0;j<=n;j++){const x=22+ww-2*ww*j/n;pts.push([x,yb+(j%2?-1.6:.8)+R()*.8])}
   g.fillStyle=shade(base,-.32);g.beginPath();g.moveTo(22.6,yy-5);for(const [x,y] of pts.slice(1))g.lineTo(x+.7,y+1);g.fill();
   g.fillStyle=shade(base,-.08);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const [x,y] of pts.slice(1))g.lineTo(x,y);g.closePath();g.fill();
   g.fillStyle=shade(base,.2);g.beginPath();g.moveTo(22,yy-6);for(const [x,y] of pts.slice(Math.ceil(n/2)+1))g.lineTo(x,y);g.lineTo(22,yb-1);g.closePath();g.fill();
   g.fillStyle=shade(base,-.22);g.beginPath();g.moveTo(22,yy-6);g.lineTo(22+ww*.55,yb-.5);g.lineTo(22+ww*.1,yb-1);g.closePath();g.fill();
   g.strokeStyle=shade(base,.34);g.lineWidth=.4;for(let j=0;j<4;j++){const x=22-ww*.2-j*ww*.18;g.beginPath();g.moveTo(x,yb-2-R()*3);g.lineTo(x-1,yb-.5);g.stroke()}}}}
/* wind sway: shear each sprite row by its height above the trunk base */
const treeF=[];
function makeSway(){treeF.length=0;const amp=[-1,-.35,.35,1];for(let v=0;v<treeV.length;v++){const src=treeV[v];if(!src){treeF.push(null);continue}const fr=[];
 for(const a of amp){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');const base=src.height*.9,sc=src.width/44;
  for(let y=0;y<src.height;y+=2){const up=Math.max(0,base-y)/base;const dx=a*1.7*sc*up*up;g.drawImage(src,0,y,src.width,2,dx,y,src.width,2)}c.w=src.w;c.h=src.h;fr.push(c)}treeF.push(fr)}}
function makeResSprites(){const mk=(w,h,f,ec)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);f(g);c.w=w;c.h=h;return grainPass(lightPass(defineEdges(c,2,ec||'#16210f'),{k:4,rim:.16,sh:.14,top:.05,bot:.12,sat:1.08}),{fine:.08,med:.08,grime:.05})};const r=mulberry(99);
 for(let v=0;v<6;v++)treeV.push(mk(44,56,g=>paintTree(g,v),'#101a0c'));
 const rock=(g,base,hi,n)=>{const gold=base==='#e1b52f';g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(17,25,15,5.2,0,0,7);g.fill();
  const rc=gold?['#8a7a5c','#7a6c52','#968464']:['#a9a59b','#9c988e','#b4b0a6'];const L=[];for(let k=0;k<n+2;k++)L.push([5+r()*24,13+r()*10,3.6+r()*4.2]);L.sort((p,q)=>p[1]-q[1]);
  for(const [x,y,s0] of L){const nv=9,pts=[];for(let j=0;j<nv;j++){const a=j/nv*6.283,rr=s0*(.78+r()*.32);pts.push([x+Math.cos(a)*rr*1.15,y+Math.sin(a)*rr*.82])}
   const col=rc[(x*7|0)%3];g.fillStyle=shade(col,-.38);g.beginPath();g.moveTo(pts[0][0]+.8,pts[0][1]+1);for(const p of pts)g.lineTo(p[0]+.8,p[1]+1);g.fill();
   g.fillStyle=col;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts)g.lineTo(p[0],p[1]);g.fill();
   g.fillStyle=shade(col,-.2);g.beginPath();g.moveTo(x+s0*1.1,y);g.lineTo(x+s0*.7,y+s0*.65);g.lineTo(x-s0*.2,y+s0*.78);g.lineTo(x+s0*.1,y+s0*.15);g.fill();
   g.fillStyle=shade(col,.22);g.beginPath();g.moveTo(x-s0*.85,y-s0*.15);g.lineTo(x-s0*.35,y-s0*.7);g.lineTo(x+s0*.35,y-s0*.62);g.lineTo(x,y-s0*.15);g.fill();
   g.strokeStyle=shade(col,-.45);g.lineWidth=.35;g.beginPath();g.moveTo(x-s0*.2,y-s0*.4);g.lineTo(x+s0*.1,y+s0*.1);g.lineTo(x+s0*.05,y+s0*.5);g.stroke();
   if(gold)for(let j=0;j<4+(s0|0);j++){const nx=x+(r()-.55)*s0*1.5,ny=y+(r()-.65)*s0*1.1,ns=.5+r()*1.1;g.fillStyle='#b8861c';g.beginPath();g.ellipse(nx+.2,ny+.2,ns*1.1,ns*.8,0,0,7);g.fill();g.fillStyle=base;g.beginPath();g.ellipse(nx,ny,ns,ns*.72,0,0,7);g.fill();g.fillStyle=hi;g.fillRect(nx-ns*.5,ny-ns*.45,ns*.6,ns*.35)}
   else{g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-s0*.4,y-s0*.5,s0*.5,s0*.18)}}
  if(gold)for(let j=0;j<5;j++){const nx=4+r()*26,ny=22+r()*5;g.fillStyle=base;g.beginPath();g.ellipse(nx,ny,.9,.6,0,0,7);g.fill();g.fillStyle=hi;g.fillRect(nx-.4,ny-.4,.5,.3)}
  else for(let j=0;j<6;j++){const nx=4+r()*26,ny=22+r()*5;g.fillStyle=rc[j%3];g.beginPath();g.ellipse(nx,ny,1,.65,0,0,7);g.fill()}};
 makeStratSprites(mk,rock);
 for(let v=0;v<3;v++){resV[2].push(mk(34,30,g=>rock(g,'#e1b52f','#fff2a8',4),'#3a2a0c'));resV[3].push(mk(34,30,g=>rock(g,'#9e9a92','#e3e0da',4),'#2a2722'));
  resV[4].push(mk(34,30,g=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(17,25,13,4.5,0,0,7);g.fill();for(const [x,y,s] of [[11,17,7],[22,16,8],[16,11,7]]){g.fillStyle='#2f6a2c';g.beginPath();g.arc(x,y,s,0,7);g.fill();g.fillStyle='#3f8436';g.beginPath();g.arc(x-1.5,y-2,s*.6,0,7);g.fill()}for(let k=0;k<12;k++){g.fillStyle=k%3?'#c8304a':'#e24b5c';g.beginPath();g.arc(6+r()*22,8+r()*14,1.6,0,7);g.fill()}},'#14240f'))}}


function makeResSprites2(){const mk=(w,h,f,ec)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);f(g);c.w=w;c.h=h;return lightPass(defineEdges(c,2,ec||'#16210f'),{k:4,rim:.16,sh:.14,top:.05,bot:.12,sat:1.08})};
 for(let v=0;v<3;v++)treeV[6+v]=mk(44,56,g=>{g.fillStyle='rgba(10,20,0,.3)';g.beginPath();g.ellipse(24,51,12,4,0,0,7);g.fill();const lean=(v-1)*3;
  g.strokeStyle='#7a5a36';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(23,51);g.quadraticCurveTo(22+lean,32,24+lean,16);g.stroke();g.strokeStyle='#5a4026';g.lineWidth=.6;for(let k=0;k<8;k++){g.beginPath();g.moveTo(21+lean*k/8,48-k*4);g.lineTo(25+lean*k/8,47-k*4);g.stroke()}
  const tx=24+lean,ty=16;for(let k=0;k<7;k++){const a=-Math.PI+k/6*Math.PI+(v*.2);const ex=tx+Math.cos(a)*15,ey=ty+Math.sin(a)*7+6;g.strokeStyle=k%2?'#3f7a2e':'#4f8f36';g.lineWidth=3;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+ex)/2,ty-6+Math.abs(Math.cos(a))*4,ex,ey);g.stroke()}
  g.fillStyle='#6a4a2a';for(const [dx,dy] of [[-1.5,1.5],[1.5,2],[0,3]]){g.beginPath();g.arc(tx+dx,ty+dy,1.4,0,7);g.fill()}},'#14200c');
 for(let v=0;v<3;v++)treeV[9+v]=mk(44,56,g=>{g.fillStyle='rgba(10,20,30,.25)';g.beginPath();g.ellipse(24,51,13,4.5,0,0,7);g.fill();g.fillStyle='#4e3420';g.fillRect(20,42,4,10);const base=v===1?'#1f4a34':'#24503a';
  for(let k=0;k<4;k++){const yy=10+k*9+v,ww=7+k*4.6;g.fillStyle=shade(base,-.18);g.beginPath();g.moveTo(22,yy-6);g.lineTo(22+ww+1,yy+9);g.lineTo(22-ww+1,yy+9);g.fill();g.fillStyle=base;g.beginPath();g.moveTo(22,yy-7);g.lineTo(22+ww,yy+8);g.lineTo(22-ww,yy+8);g.fill();
   g.fillStyle='#f4f8fc';g.beginPath();g.moveTo(22,yy-7);g.lineTo(22+ww*.55,yy+2);g.quadraticCurveTo(22,yy+.5,22-ww*.6,yy+2.6);g.closePath();g.fill()}},'#14202a');
 resV[5]=[];for(let v=0;v<3;v++)resV[5].push(mk(34,30,g=>{g.strokeStyle='rgba(230,245,255,.55)';g.lineWidth=1;g.beginPath();g.ellipse(17,20,13,5,0,0,7);g.stroke();g.beginPath();g.ellipse(17,20,8,3,0,0,7);g.stroke();
  for(const [x,y,a] of [[11,18,.2],[20,21,-.3],[16,24,.1]].slice(0,2+v%2)){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#24506a';g.beginPath();g.ellipse(0,0,4,1.5,0,0,7);g.fill();g.beginPath();g.moveTo(-3.6,0);g.lineTo(-6,-1.8);g.lineTo(-6,1.8);g.fill();g.restore()}},'#1a3040'))}

/* ---------- mountain rocks ---------- */
const rockCache={};
function rockSprite(v){const key=S.biome+v;if(rockCache[key])return rockCache[key];const w=72,h=70,c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);
 const r=mulberry(911+v*37);const pal=S.biome==='desert'?['#c27a4e','#9a5a38','#6e3c26','#e0a070']:S.biome==='snow'?['#9a9aa2','#74747e','#50505a','#f4f6fa']:['#9a958a','#76716a','#53504a','#b8b2a4'];
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(36,h-12,32,10,0,0,7);g.fill();
 const peaks=2+v%2;for(let k=0;k<peaks;k++){const cx=18+k*(36/(peaks-1||1))+(r()-.5)*8,top=8+r()*18+(k%2)*8,bw=22+r()*6,base=h-12;
  const L=[cx-bw,base],T=[cx+(r()-.5)*6,top],Rr=[cx+bw,base],M=[cx+(r()-.5)*5,base+3];
  g.fillStyle=pal[0];g.beginPath();g.moveTo(...L);g.lineTo(cx-bw*.55,top+(base-top)*.45);g.lineTo(...T);g.lineTo(...M);g.closePath();g.fill();
  g.fillStyle=pal[1];g.beginPath();g.moveTo(...T);g.lineTo(cx+bw*.5,top+(base-top)*.4);g.lineTo(...Rr);g.lineTo(...M);g.closePath();g.fill();
  g.strokeStyle=pal[2];g.lineWidth=.8;for(let j=0;j<4;j++){const yy=top+(base-top)*(.3+j*.17);g.beginPath();g.moveTo(cx-bw*(.2+j*.15)+r()*3,yy);g.lineTo(cx-bw*(.05+j*.1),yy+3+r()*2);g.stroke();g.beginPath();g.moveTo(cx+bw*(.15+j*.14),yy-1);g.lineTo(cx+bw*(.3+j*.14),yy+4);g.stroke()}
  if(S.biome!=='desert'){g.fillStyle=pal[3];g.beginPath();g.moveTo(T[0],T[1]);const sd=(base-top)*(S.biome==='snow'?.42:.22);g.lineTo(T[0]-sd*.8,T[1]+sd);g.lineTo(T[0]-sd*.3,T[1]+sd*.8);g.lineTo(T[0],T[1]+sd*1.1);g.lineTo(T[0]+sd*.4,T[1]+sd*.75);g.lineTo(T[0]+sd*.7,T[1]+sd*.9);g.closePath();g.fill()}
  else{g.fillStyle='rgba(255,220,170,.25)';for(let j=1;j<4;j++){const yy=top+(base-top)*j/4;g.fillRect(cx-bw*j/4,yy,bw*j/2,1.4)}}}
 c.w=w;c.h=h;const out=defineEdges(c,2,S.biome==='desert'?'#3a1c10':'#22201c');rockCache[key]=out;return out}

/* ---------- architecture that improves with each phase ---------- */
const TIERS={
 west:[{wall:'#9a7650',wallTex:'log',big:'#8e6c4a',bigTex:'plank',stone:'#8c8577',roof:'#b39a5e',roofTex:'thatch',kind:'steep',wood:'#5a3e24'},
       {wall:'#e2d3b0',wallTex:'timber',big:'#d8c8a4',bigTex:'timber',stone:'#9e978a',roof:'#6e5038',roofTex:'slate',kind:'gable',wood:'#5e3f26'},null,
       {wall:'#f2ead8',wallTex:'timber',big:'#d2cbbd',bigTex:'stone',stone:'#c4bdae',roof:'#585e6c',roofTex:'slate',kind:'gable',wood:'#4a2e1a'}],
 east:[{wall:'#a8865c',wallTex:'plank',big:'#9c7c56',bigTex:'plank',stone:'#8e8a7e',roof:'#b29c62',roofTex:'thatch',kind:'gable',wood:'#5a3a26'},
       {wall:'#e6dcc4',wallTex:'east',big:'#d9cfb6',bigTex:'plank',stone:'#a8a496',roof:'#6a5a48',roofTex:'slate',kind:'pagoda',wood:'#5a3a26'},null,
       {wall:'#f6f1e4',wallTex:'east',big:'#f2ecdc',bigTex:'east',stone:'#c8c4b6',roof:'#2e6a58',roofTex:'slate',kind:'pagoda',wood:'#7a1e1a'}],
 mid:[{wall:'#b48e62',wallTex:'sand',big:'#ad885e',bigTex:'sand',stone:'#a8936c',roof:'#a88a5e',roofTex:null,kind:'flat',dome:'#8a7050',wood:'#6a4a2e'},
      {wall:'#cdb080',wallTex:'sand',big:'#c8aa7c',bigTex:'sand',stone:'#bca97e',roof:'#d8c08e',roofTex:null,kind:'flat',dome:'#a06a3a',wood:'#7a5636'},null,
      {wall:'#efe2c2',wallTex:'sand',big:'#eadcb8',bigTex:'sand',stone:'#ddd0aa',roof:'#f4e6c0',roofTex:null,kind:'flat',dome:'#2a8aa8',wood:'#7a5636'}],
 norse:[{wall:'#6e5038',wallTex:'log',big:'#6a4e36',bigTex:'log',stone:'#857f74',roof:'#7c8a4a',roofTex:'thatch',kind:'steep',wood:'#4a3220'},
        {wall:'#8b6443',wallTex:'log',big:'#806048',bigTex:'plank',stone:'#948f84',roof:'#9a8650',roofTex:'thatch',kind:'steep',wood:'#5e4129'},
        {wall:'#94704c',wallTex:'plank',big:'#a29c90',bigTex:'stone',stone:'#a29c90',roof:'#6a4c32',roofTex:'slate',kind:'steep',wood:'#4e3420'},
        {wall:'#9a7250',wallTex:'plank',big:'#bcb6a8',bigTex:'stone',stone:'#b4ae9f',roof:'#4a4a52',roofTex:'slate',kind:'steep',wood:'#3e2a1a'}]};
let CUR_CIV=null;function tierStyle(sk,tier){const t=(TIERS[sk]&&TIERS[sk][tier])||SP[sk];const a=CUR_CIV&&CIVARCH[CUR_CIV];if(!a||tier<1)return a&&a.t0?Object.assign({},t,a.t0):t;if(tier===1)return Object.assign({},t,a.t2,{big:t.big,bigTex:t.bigTex,roof:shade(a.t2.roof||t.roof,-.12),roofTex:(a.t2.roofTex==='tile'?'slate':a.t2.roofTex)||t.roofTex,deco:null});return tier===2?Object.assign({},SP[sk],a.t2):Object.assign({},SP[sk],a.t2,a.t3||{})}
function bTier(o){const p=P&&P[o];return p?Math.min(3,p.phase||0):2}
function evictSprites(o){for(const k of [...sprC.keys()]){const a=k.split('|');if(a[2]==String(o))sprC.delete(k)}}
function royalTrim(g,type,col){const d=B[type],w=d.w,h=d.h;const zm=ZMX[type]||100;
 for(const [x,y] of [[.15,h-.1],[w-.1,h-.1]]){banner(g,x,y,0,col,Math.min(46,zm*.42))}
 const p=PJ(w/2,h-.05,0);g.fillStyle='#e8c15a';g.strokeStyle='#6a4a10';g.lineWidth=.8;g.beginPath();g.arc(p[0],p[1]-zm*.22,3.4,0,7);g.fill();g.stroke();g.fillStyle=col;g.beginPath();g.arc(p[0],p[1]-zm*.22,1.8,0,7);g.fill()}
function rusticBits(g,type){const d=B[type],w=d.w,h=d.h;
 const p=PJ(w-.15,h*.55,0);g.fillStyle='#6b4a2c';for(let k=0;k<3;k++){g.beginPath();g.ellipse(p[0]+k*2.4,p[1]-k*2.6,4.6,2,0,0,7);g.fill();g.fillStyle=k%2?'#6b4a2c':'#7a5636'}g.fillStyle='#c8a868';for(let k=0;k<3;k++){g.beginPath();g.arc(p[0]-3+k*3.4,p[1]-2.6*k-1,1,0,7);g.fill()}
 const q=PJ(.2,h-.2,0);g.fillStyle='#c9ad62';g.strokeStyle='#7a6030';g.lineWidth=.8;g.beginPath();g.ellipse(q[0],q[1]-4,6,4.5,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(q[0]-5,q[1]-4);g.lineTo(q[0]+5,q[1]-4);g.stroke();
 yardProps(g,type,w,h)}
/* barrels, crates, sacks and a cart: lived-in clutter around buildings */
function barrel(g,x,y,s=1){const gr=g.createLinearGradient(x-3*s,0,x+3*s,0);gr.addColorStop(0,'#5a3a20');gr.addColorStop(.4,'#9a6a3c');gr.addColorStop(1,'#4a2e18');g.fillStyle=gr;g.beginPath();g.moveTo(x-2.6*s,y);g.quadraticCurveTo(x-3.3*s,y-3.5*s,x-2.6*s,y-7*s);g.lineTo(x+2.6*s,y-7*s);g.quadraticCurveTo(x+3.3*s,y-3.5*s,x+2.6*s,y);g.closePath();g.fill();g.fillStyle='#7a5432';g.beginPath();g.ellipse(x,y-7*s,2.6*s,1.1*s,0,0,7);g.fill();g.strokeStyle='#2e2a26';g.lineWidth=.7*s;for(const k of [1.4,5.4]){g.beginPath();g.moveTo(x-3*s,y-k*s);g.quadraticCurveTo(x,y-(k-.9)*s,x+3*s,y-k*s);g.stroke()}}
function crate(g,x,y,s=1){g.fillStyle='#8a6438';g.beginPath();g.moveTo(x,y);g.lineTo(x+4*s,y-2*s);g.lineTo(x+4*s,y-7*s);g.lineTo(x,y-5*s);g.closePath();g.fill();g.fillStyle='#6a4a28';g.beginPath();g.moveTo(x,y);g.lineTo(x-4*s,y-2*s);g.lineTo(x-4*s,y-7*s);g.lineTo(x,y-5*s);g.closePath();g.fill();g.fillStyle='#b08a52';g.beginPath();g.moveTo(x,y-5*s);g.lineTo(x+4*s,y-7*s);g.lineTo(x,y-9*s);g.lineTo(x-4*s,y-7*s);g.closePath();g.fill();g.strokeStyle='#3e2a14';g.lineWidth=.5*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+4*s,y-7*s);g.moveTo(x,y);g.lineTo(x-4*s,y-7*s);g.stroke()}
function sack(g,x,y,s=1){g.fillStyle='#c8b080';g.beginPath();g.moveTo(x-2.4*s,y);g.quadraticCurveTo(x-3*s,y-4*s,x-.6*s,y-5.4*s);g.lineTo(x+.6*s,y-5.4*s);g.quadraticCurveTo(x+3*s,y-4*s,x+2.4*s,y);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(x+.4*s,y);g.quadraticCurveTo(x+2.6*s,y-3*s,x+.6*s,y-5.2*s);g.lineTo(x+2.4*s,y);g.fill();g.strokeStyle='#6a5030';g.lineWidth=.6*s;g.beginPath();g.moveTo(x-.8*s,y-5*s);g.lineTo(x+.8*s,y-5*s);g.stroke()}
function yardProps(g,type,w,h){const R=mulberry(type.length*131+w*7);const spots=[[w+.05,h*.25],[w*.3,h+.1],[w+.1,h*.85],[w*.75,h+.15]];const n=type==='house'?1:type==='tc'||type==='market'||type==='storehouse'||type==='dock'?4:2;for(let k=0;k<n;k++){const [sx,sy]=spots[k%4];const p=PJ(sx,sy,0);const r=R();if(r<.4){barrel(g,p[0],p[1],.9);if(R()<.5)barrel(g,p[0]+5,p[1]+1.5,.8)}else if(r<.75){crate(g,p[0],p[1],.9);if(R()<.5)sack(g,p[0]-6,p[1]+1,.9)}else{sack(g,p[0],p[1]);sack(g,p[0]+4,p[1]+1.2,.9)}}}

/* ---------- walls that join up with their neighbours ---------- */
function crenel(g,x,y,z,w,d,axis,col){if(NOCREN)return;const m=.13;FNS=true;const L=[];if(axis==='y'){for(let t=.03;t<d-.04;t+=.25){L.push([x,y+t]);L.push([x+w-m,y+t])}}else{for(let t=.03;t<w-.04;t+=.25){L.push([x+t,y]);L.push([x+t,y+d-m])}}
 L.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const [a,b] of L)box3(g,a,b,z,m,m,5,col,null,shade(col,.15));FNS=false}
function wallModel(g,type,sk,col,tier,m){NOCREN=WERA==='e3'&&type!=='palisade'&&type!=='pgate';try{wallModel0(g,type,sk,col,tier,m)}finally{NOCREN=false}}
function wallModel0(g,type,sk,col,tier,m){const st=tierStyle(sk,tier);const N=m&1,E=m&2,S=m&4,Wm=m&8;
 if(type==='wire'){const pts=[];if(N)pts.push([.5,.02]);if(S)pts.push([.5,.98]);if(Wm)pts.push([.02,.5]);if(E)pts.push([.98,.5]);if(!m)pts.push([.08,.5],[.92,.5]);shadow3(g,.3,.4,.4,.2,10);
  const post=(a,b)=>{FNS=true;box3(g,a-.035,b-.035,0,.07,.07,17,'#5c4832',null,'#6e563c');FNS=false};
  for(const [a,b] of pts){g.lineCap='round';for(const z of [5,10,15]){const p=PJ(.5,.5,z),q=PJ(a,b,z);g.strokeStyle=z===10?'#7b7f85':'#9a9ea4';g.lineWidth=.9;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
   g.strokeStyle='#5f6368';g.lineWidth=.8;g.beginPath();for(let k=0;k<=16;k++){const f=k/16,p=PJ(.5+(a-.5)*f,.5+(b-.5)*f,8+Math.sin(k*1.9)*6);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();
   if(a>.06&&a<.94&&b>.06&&b<.94)post(a,b)}post(.5,.5);return}
 if(type==='palisade'||type==='pgate'){const pts=[[.5,.5]];if(N)pts.push([.5,.28],[.5,.07]);if(S)pts.push([.5,.72],[.5,.93]);if(Wm)pts.push([.28,.5],[.07,.5]);if(E)pts.push([.72,.5],[.93,.5]);
  if(!m)pts.push([.3,.3],[.7,.3],[.3,.7],[.7,.7]);if(type==='pgate'){const ax=E||Wm||!(N||S)?'x':'y';const ps=ax==='x'?[[.08,.5],[.92,.5]]:[[.5,.08],[.5,.92]];FNS=true;
   for(const [a,b] of ps){box3(g,a-.1,b-.1,0,.2,.2,38,'#6e4a2a','pwood',null);hip(g,a-.1,b-.1,38,.2,.2,7,0,'#8a6239',null)}
   if(ax==='x')box3(g,.12,.42,30,.76,.16,4,'#6e4a2a','pwood','#7a5636');else box3(g,.42,.12,30,.16,.76,4,'#6e4a2a','pwood','#7a5636');
   FNS=false;const p=PJ(.5,.5,40);g.fillStyle=col;g.fillRect(p[0]-5,p[1]-3,10,5);return}
  shadow3(g,.3,.3,.4,.4,20);FNS=true;pts.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);const ptw=!((N&&S&&!E&&!Wm)||(E&&Wm&&!N&&!S));for(const [a,b] of pts){const c=ptw&&a===.5&&b===.5,r=c?.15:.1,hh=c?36:22+Math.round((a*31+b*17)%3)*2;box3(g,a-r,b-r,0,r*2,r*2,hh,c?'#7c5630':'#8a6239','pwood',null);hip(g,a-r,b-r,hh,r*2,r*2,c?10:7,0,'#a07648',null)}FNS=false;return}
 const sc=WERA==='e3'?'#b4b4ae':WERA==='e2'?'#9c5646':st.stone,tex=WERA==='e3'?'pconc':WERA==='e2'?'pbrick':sk==='mid'?'psand':'pstone',top=shade(sc,.1);const hw=WERA==='e3'?22:26,t0=.27,tw=.46;
 if(type==='gate'){const ax=E||Wm||!(N||S)?'x':'y';shadow3(g,0,0,1,1,34);
  const T=.2,G0=t0-.1,GW=tw+.2,TH=50,MH=42;
  if(ax==='x'){box3(g,0,G0-.04,0,T,GW+.08,TH,sc,tex,top);box3(g,T,G0,0,1-2*T,GW,MH,shade(sc,-.04),tex,top);box3(g,1-T,G0-.04,0,T,GW+.08,TH,sc,tex,top);crenel(g,0,G0-.04,TH,T,GW+.08,'x',sc);crenel(g,1-T,G0-.04,TH,T,GW+.08,'x',sc);crenel(g,T,G0,MH,1-2*T,GW,'x',sc)}
  else{box3(g,G0-.04,0,0,GW+.08,T,TH,sc,tex,top);box3(g,G0,T,0,GW,1-2*T,MH,shade(sc,-.04),tex,top);box3(g,G0-.04,1-T,0,GW+.08,T,TH,sc,tex,top);crenel(g,G0-.04,0,TH,GW+.08,T,'y',sc);crenel(g,G0-.04,1-T,TH,GW+.08,T,'y',sc);crenel(g,G0,T,MH,GW,1-2*T,'y',sc)}
  banner(g,.5,.5,MH+6,col,13);return}
 /* a plain run only where the wall carries straight on; every end, corner and junction gets a raised turret */
 const straightY=N&&S&&!E&&!Wm,straightX=E&&Wm&&!N&&!S;
 if(straightY){const y0=N?0:t0,y1=S?1:t0+tw;shadow3(g,t0,y0,tw,y1-y0,hw);box3(g,t0,y0,0,tw,y1-y0,hw,sc,tex,top);crenel(g,t0,y0,hw,tw,y1-y0,'y',sc);return}
 if(straightX){const x0=Wm?0:t0,x1=E?1:t0+tw;shadow3(g,x0,t0,x1-x0,tw,hw);box3(g,x0,t0,0,x1-x0,tw,hw,sc,tex,top);crenel(g,x0,t0,hw,x1-x0,tw,'x',sc);return}
 shadow3(g,0,0,1,1,hw);const arm=(x,y,w,d,ax)=>{box3(g,x,y,0,w,d,hw,sc,tex,top);crenel(g,x,y,hw,w,d,ax,sc)};
 if(N)arm(t0,0,tw,t0,'y');if(Wm)arm(0,t0,t0,tw,'x');const ph=hw+15,tx=t0-.1,ts=tw+.2;box3(g,tx,tx,0,ts,ts,ph,shade(sc,.03),tex,top);if(!NOCREN)merlons(g,tx,tx,ph,ts,ts,sc);else box3(g,tx-.03,tx-.03,ph,ts+.06,ts+.06,3,shade(sc,-.1),null,shade(sc,.06));if(E)arm(t0+tw,t0,1-t0-tw,tw,'x');if(S)arm(t0,t0+tw,tw,1-t0-tw,'y')}
function wallMask(b){let m=0;const D=[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]];for(const [dx,dy,bit] of D){const x=b.x+dx,y=b.y+dy;if(x<0||y<0||x>=W||y>=H)continue;const n=ents.get(occ[y*W+x]);if(n&&n.k==='b'&&n.o===b.o&&B[n.type].wall&&((n.type==='palisade'||!!B[n.type].wood)===(b.type==='palisade'||!!B[b.type].wood))&&((n.type==='wire')===(b.type==='wire')))m|=bit}return m}

/* ---------- live gates: a portcullis that lifts and doors that swing ---------- */
const gateAxis=b=>{const m=wallMask(b);return (m&2)||(m&8)||!((m&1)||(m&4))?'x':'y'};
function drawGateLive(g,b){const op=b.open||0,ax=gateAxis(b);
 if(b.type==='gate'){const t0=.27,tw=.46,F=t0-.1+tw+.2;const a=.25,c=.75,h0=30,ar=(c-a)/2;
  const P3=(u,z)=>ax==='x'?PJ(b.x+u,b.y+F,z):PJ(b.x+F,b.y+u,z);const arch=[];arch.push(P3(a,0));for(let k=0;k<=10;k++){const th=Math.PI-k/10*Math.PI;arch.push(P3(.5+Math.cos(th)*ar,h0-ar*36*.6+Math.sin(th)*ar*36*.6))}arch.push(P3(c,0));
  const path=()=>{g.beginPath();g.moveTo(arch[0][0],arch[0][1]);for(const q of arch)g.lineTo(q[0],q[1]);g.closePath()};
  g.save();path();g.fillStyle='#120c08';g.fill();g.strokeStyle='#5a5248';g.lineWidth=2.2;g.stroke();g.clip();
  const lift=op*h0*.95;g.strokeStyle='#4a4b54';g.lineWidth=2;g.beginPath();for(let u=a+.035;u<c;u+=.065){const p0=P3(u,lift),p1=P3(u,lift+h0+4);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}
  for(let z=lift+4;z<lift+h0+4;z+=6){const p0=P3(a,z),p1=P3(c,z);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}g.stroke();
  g.strokeStyle='rgba(190,195,210,.45)';g.lineWidth=.7;g.beginPath();for(let u=a+.035;u<c;u+=.065){const p0=P3(u+.008,lift+1),p1=P3(u+.008,lift+h0+3);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}g.stroke();g.strokeStyle='rgba(190,195,210,.35)';g.lineWidth=.6;g.beginPath();for(let z=lift+4.6;z<lift+h0+4;z+=6){const p0=P3(a,z),p1=P3(c,z);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}g.stroke();
  g.fillStyle='#2c2c32';for(let u=a+.035;u<c;u+=.065){const p=P3(u,lift);g.beginPath();g.moveTo(p[0]-1.6,p[1]-1);g.lineTo(p[0]+1.6,p[1]-1);g.lineTo(p[0],p[1]+3.5);g.fill()}
  if(b.locked){const p=P3(.5,h0*.45);g.fillStyle='#e8c15a';g.fillRect(p[0]-3,p[1]-3,6,6)}g.restore();return}
 /* two wooden doors hinged on the posts, swinging inward */
 const ang=op*Math.PI*.46,H=26,L=.4;const leaves=[];
 for(const s of [-1,1]){const hu=.5+s*.42;const hx=ax==='x'?b.x+hu:b.x+.5,hy=ax==='x'?b.y+.5:b.y+hu;const dx=ax==='x'?-s:0,dy=ax==='x'?0:-s;const nx=ax==='x'?0:-1,ny=ax==='x'?-1:0;
  const ex=hx+(dx*Math.cos(ang)+nx*Math.sin(ang))*L,ey=hy+(dy*Math.cos(ang)+ny*Math.sin(ang))*L;leaves.push({hx,hy,ex,ey,d:(hx+ex)/2+(hy+ey)/2})}
 leaves.sort((p,q)=>p.d-q.d);for(const l of leaves){const q=[PJ(l.hx,l.hy,0),PJ(l.ex,l.ey,0),PJ(l.ex,l.ey,H),PJ(l.hx,l.hy,H)];
  g.beginPath();g.moveTo(q[0][0],q[0][1]);for(const v of q)g.lineTo(v[0],v[1]);g.closePath();g.fillStyle=shade('#9a7046',-.12*Math.sin(ang));g.fill();g.strokeStyle='#3a2414';g.lineWidth=1;g.stroke();
  g.strokeStyle='rgba(50,30,14,.6)';g.lineWidth=.7;g.beginPath();for(let k=1;k<4;k++){const t=k/4;const a0=PJ(l.hx+(l.ex-l.hx)*t,l.hy+(l.ey-l.hy)*t,0),a1=PJ(l.hx+(l.ex-l.hx)*t,l.hy+(l.ey-l.hy)*t,H);g.moveTo(a0[0],a0[1]);g.lineTo(a1[0],a1[1])}g.stroke();
  g.strokeStyle='#3a3a40';g.lineWidth=1.6;g.beginPath();for(const z of [5,H-5]){const a0=PJ(l.hx,l.hy,z),a1=PJ(l.ex,l.ey,z);g.moveTo(a0[0],a0[1]);g.lineTo(a1[0],a1[1])}g.stroke()}}

/* ---------- cobbled stone roads that join with their neighbours ---------- */
const roadC={};
/* railway track: ballast, sleepers and two rails along each joined direction */
const railC={};function railSprite(m){if(railC[m])return railC[m];const sc=2.5,pad=4,c=document.createElement('canvas');c.width=(HW*2+pad*2)*sc;c.height=(HH*2+pad*2)*sc;const g=c.getContext('2d');g.scale(sc,sc);g.translate(pad+HW,pad);const P2=(x,y)=>[(x-y)*HW,(x+y)*HH];
 const arms=[];if(m&1)arms.push([.5,.5,.5,0]);if(m&4)arms.push([.5,.5,.5,1]);if(m&8)arms.push([.5,.5,0,.5]);if(m&2)arms.push([.5,.5,1,.5]);if(!arms.length)arms.push([.5,.5,0,.5],[.5,.5,1,.5]);if(arms.length===1){const a=arms[0];arms.push([.5,.5,.5+(.5-a[2])*.7,.5+(.5-a[3])*.7])}
 const band=(x0,y0,x1,y1,hw,col)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,px=-dy/L*hw,py=dx/L*hw,a=P2(x0+px,y0+py),b=P2(x1+px,y1+py),d=P2(x1-px,y1-py),e=P2(x0-px,y0-py);g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(d[0],d[1]);g.lineTo(e[0],e[1]);g.closePath();g.fill()};
 if(m===3||m===6||m===12||m===9){/* a bend: the track sweeps round in a quarter circle instead of meeting at a right angle */
  const cx=(m&2)?1:0,cy=(m&1)?0:1,a0=Math.atan2(.5-cy,.5-cx)-Math.PI/4,N=10,pt=(r,k)=>{const a=a0+Math.PI/2*k/N;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]};
  const ring=(r0,r1,col)=>{g.fillStyle=col;g.beginPath();for(let k=0;k<=N;k++){const q=pt(r1,k<0?0:k),v=P2(q[0],q[1]);k?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1])}for(let k=N;k>=0;k--){const q=pt(r0,k),v=P2(q[0],q[1]);g.lineTo(v[0],v[1])}g.closePath();g.fill()};
  ring(.2,.8,'#857d70');ring(.26,.74,'#978f82');for(let k=0;k<6;k++){const f=(k+.5)/6*N,a=pt(.28,f),b=pt(.72,f);band(a[0],a[1],b[0],b[1],.035,'#4c3a2a')}
  for(const r of [.38,.62]){ring(r-.022,r+.022,'#2a2c30');ring(r-.008,r+.008,'#b4bac2')}
  c.ox=pad+HW;c.oy=pad;c.w=c.width/sc;c.h=c.height/sc;railC[m]=c;return c}
 for(const [x0,y0,x1,y1] of arms)band(x0-(x1-x0)*.5,y0-(y1-y0)*.5,x1,y1,.3,'#857d70');for(const [x0,y0,x1,y1] of arms)band(x0-(x1-x0)*.4,y0-(y1-y0)*.4,x1,y1,.24,'#978f82');
 for(const [x0,y0,x1,y1] of arms){const dx=x1-x0,dy=y1-y0;for(let k=0;k<4;k++){const f=.08+k*.25,cx=x0+dx*f,cy=y0+dy*f,L=Math.hypot(dx,dy)||1;band(cx-dx/L*.035,cy-dy/L*.035,cx+dx/L*.035,cy+dy/L*.035,.22,'#4c3a2a')}}
 for(const [x0,y0,x1,y1] of arms){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,px=-dy/L*.12,py=dx/L*.12;for(const s of [-1,1]){band(x0+px*s,y0+py*s,x1+px*s,y1+py*s,.022,'#2a2c30');band(x0+px*s,y0+py*s,x1+px*s,y1+py*s,.008,'#b4bac2')}}
 c.ox=pad+HW;c.oy=pad;c.w=c.width/sc;c.h=c.height/sc;railC[m]=c;return c}
function roadMask(b){let m=0;const D=[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]];for(const [dx,dy,bit] of D){const x=b.x+dx,y=b.y+dy;if(x<0||y<0||x>=W||y>=H)continue;const n=ents.get(occ[y*W+x]);if(n&&n.type===b.type)m|=bit}return m}
function roadSprite(m,er){er=er||'';const key=(S&&S.biome||'temp')+m+er;if(roadC[key])return roadC[key];const sc=2.5,pad=4,c=document.createElement('canvas');c.width=(HW*2+pad*2)*sc;c.height=(HH*2+pad*2)*sc;const g=c.getContext('2d');g.scale(sc,sc);g.translate(pad+HW,pad);
 const P2=(x,y)=>[(x-y)*HW,(x+y)*HH];const r=mulberry(500+m);const base=S&&S.biome==='desert'?[176,150,112]:S&&S.biome==='snow'?[150,150,156]:[138,130,118];
 const quad=(x0,y0,x1,y1)=>{const a=P2(x0,y0),b=P2(x1,y0),cc=P2(x1,y1),d=P2(x0,y1);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath()};
 // the paved area: a centre square plus arms toward each joined neighbour (a full tile when it has 3+ neighbours)
 const n=((m&1)?1:0)+((m&2)?1:0)+((m&4)?1:0)+((m&8)?1:0);const e=.12;const parts=n>=3||!m?[[e*(m&8?0:1),e*(m&1?0:1),1-e*(m&2?0:1),1-e*(m&4?0:1)]]:[[e,e,1-e,1-e]];
 if(n>0&&n<3){if(m&1)parts.push([e,0,1-e,e]);if(m&4)parts.push([e,1-e,1-e,1]);if(m&8)parts.push([0,e,e,1-e]);if(m&2)parts.push([1-e,e,1,1-e])}
 if(n===2){if((m&1)&&(m&2))parts.push([1-e,0,1,e]);if((m&2)&&(m&4))parts.push([1-e,1-e,1,1]);if((m&4)&&(m&8))parts.push([0,1-e,e,1]);if((m&8)&&(m&1))parts.push([0,0,e,e])}
 g.save();g.beginPath();for(const [x0,y0,x1,y1] of parts){const a=P2(x0,y0),b=P2(x1,y0),cc=P2(x1,y1),d=P2(x0,y1);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath()}g.clip();
 const rim=typeof ptexImg==='function'?ptexImg(er==='e3'?'t_asphalt':er==='e2'?'t_setts':'t_cobble'):null;
 if(rim){g.beginPath();g.rect(-HW,0,HW*2,HH*2);ptexFill(g,rim,P2(0,0),P2(1,0),P2(0,1),.22,.22);const tint=er==='e3'?null:S&&S.biome==='desert'?'rgba(214,180,120,.28)':S&&S.biome==='snow'?'rgba(236,240,248,.32)':null;if(tint){g.fillStyle=tint;g.fill()}}
 else{g.fillStyle=`rgb(${base[0]-62},${base[1]-62},${base[2]-60})`;g.fillRect(-HW,0,HW*2,HH*2);}
 if(!rim)for(let yy=0;yy<1;yy+=.17)for(let xx=-.05+(Math.round(yy/.17)%2)*.09;xx<1.05;xx+=.18){const w=.14+r()*.03,h=.13+r()*.02,sh=(r()-.5)*28;const cx=xx+w/2,cy=yy+h/2;
  const pts=[P2(cx-w/2,cy-h/2),P2(cx+w/2,cy-h/2),P2(cx+w/2,cy+h/2),P2(cx-w/2,cy+h/2)];g.fillStyle=`rgb(${base[0]+18+sh|0},${base[1]+18+sh|0},${base[2]+18+sh|0})`;g.beginPath();g.moveTo(pts[0][0],pts[0][1]-.6);for(const q of pts)g.lineTo(q[0],q[1]-.6);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=.5;g.beginPath();g.moveTo(pts[0][0],pts[0][1]-.6);g.lineTo(pts[1][0],pts[1][1]-.6);g.stroke()}
 g.restore();g.strokeStyle='rgba(44,34,24,.85)';g.lineWidth=1.5;const ln=(a,b)=>{const A=P2(a[0],a[1]),Bp=P2(b[0],b[1]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(Bp[0],Bp[1]);g.stroke()};
 const [x0,y0,x1,y1]=parts[0];if(!(m&1))ln([x0,y0],[x1,y0]);if(!(m&2))ln([x1,y0],[x1,y1]);if(!(m&4))ln([x1,y1],[x0,y1]);if(!(m&8))ln([x0,y1],[x0,y0]);
 if(n>0&&n<3){const NE=n===2&&(m&1)&&(m&2),SE=n===2&&(m&2)&&(m&4),SW=n===2&&(m&4)&&(m&8),NW=n===2&&(m&8)&&(m&1);
  if(m&1){if(!NW)ln([e,0],[e,e]);if(!NE)ln([1-e,0],[1-e,e])}if(m&4){if(!SW)ln([e,1-e],[e,1]);if(!SE)ln([1-e,1-e],[1-e,1])}if(m&8){if(!NW)ln([0,e],[e,e]);if(!SW)ln([0,1-e],[e,1-e])}if(m&2){if(!NE)ln([1-e,e],[1,e]);if(!SE)ln([1-e,1-e],[1,1-e])}}
 c.ox=pad+HW;c.oy=pad;c.w=c.width/sc;c.h=c.height/sc;roadC[key]=c;return c}

/* ---------- each civilization's own architecture ---------- */
const CIVARCH={
 english:{t2:{wall:'#efe4c8',wallTex:'timber',roof:'#8a3a28',roofTex:'tile'},t3:{roof:'#7a2e22',roofTex:'tile',big:'#e0dacb'}},
 french:{t2:{wall:'#f0e6cc',wallTex:'stone',big:'#e4dcc6',roof:'#4a5870',roofTex:'slate',kind:'steep',deco:'spire'},t3:{roof:'#36425a',big:'#f2ecdc'}},
 germans:{t2:{wall:'#d8c49c',wallTex:'timber',roof:'#6a2a20',roofTex:'tile',kind:'steep',deco:'spire'},t3:{roof:'#2e5a46',roofTex:'slate',big:'#d8d0c0'}},
 castilians:{t2:{wall:'#f4efe4',wallTex:'sand',big:'#e8dcc0',roof:'#c0632e',roofTex:'tile'},t3:{roof:'#a84e24',big:'#f2e6cc'}},
 byzantines:{t2:{wall:'#c89a78',wallTex:'stone',big:'#c49478',stone:'#b88c70',dome:'#c8a040'},t3:{dome:'#e8c050',big:'#dcc0a8'}},
 saracens:{t2:{dome:'#3f8f93'},t3:{dome:'#2a8aa8',big:'#efe2c2'}},
 vikings:{t2:{wall:'#6e4e34',wallTex:'log',roof:'#5e7a3a',roofTex:'thatch',kind:'steep'},t3:{roof:'#3e5a32',roofTex:'slate',big:'#a8a49a',bigTex:'stone'}},
 celts:{t2:{wall:'#9a948a',wallTex:'stone',roof:'#a8925a',roofTex:'thatch',kind:'steep'},t3:{roof:'#9a8248',roofTex:'thatch',big:'#b0aaa0',bigTex:'stone'}},
 japanese:{t2:{wall:'#efe9da',wallTex:'east',roof:'#3e4a52'},t3:{roof:'#2a343c',wood:'#2a1a14'}},
 chinese:{t2:{wall:'#e8dcc4',wallTex:'east',roof:'#c89a30',roofTex:'tile',wood:'#8a2a1e'},t3:{roof:'#2e7a50',roofTex:'tile'}},
 mongols:{t0:{kind:'yurt'},t2:{wall:'#efe8dc',wallTex:'plank',roof:'#8a6a48',roofTex:'thatch',kind:'yurt'},t3:{roof:'#b8903a',roofTex:'tile'}},
 scots:{t2:{wall:'#8e8a80',wallTex:'stone',big:'#9a968c',bigTex:'stone',roof:'#4a4e56',roofTex:'slate',kind:'steep'},t3:{big:'#b4b0a6',roof:'#3a3e46'}},
 poles:{t2:{wall:'#a8865a',wallTex:'plank',roof:'#4a7a5a',roofTex:'slate',kind:'steep'},t3:{roof:'#8a3a2a',roofTex:'tile',big:'#e6dccb',wall:'#e8dcc4',wallTex:'timber'}},
 rus:{t2:{wall:'#8a6040',wallTex:'log',roof:'#6a5038',roofTex:'slate',kind:'steep',dome:'#3a7ac8',deco:'onion'},t3:{dome:'#e0b040',big:'#f0ece2',bigTex:'stone',roof:'#3a6a58'}},
 ottomans:{t2:{wall:'#ece6da',wallTex:'sand',big:'#e8e2d4',dome:'#7a8088',deco:'minaret'},t3:{dome:'#8a929c',big:'#f6f2ea'}},
 persians:{t2:{wall:'#d8b88a',dome:'#2aa0b0',deco:'minaret'},t3:{dome:'#1fb8c8',big:'#e8d4b0'}},
 koreans:{t2:{wall:'#f4f0e6',wallTex:'east',roof:'#6a7480',wood:'#2e6a4a'},t3:{roof:'#56606c',wood:'#8a2a22'}},
 malians:{t0:{wall:'#a87a4e'},t2:{wall:'#b8875a',wallTex:'sand',big:'#b0805a',stone:'#a87a52',roof:'#b8875a',dome:'#a07048',deco:'torons'},t3:{wall:'#c8946a',big:'#c49068'}},
 ethiopians:{t2:{wall:'#a89078',wallTex:'stone',big:'#9a8670',stone:'#a08a72',roof:'#a8925a',roofTex:'thatch',kind:'steep',dome:'#a8925a',deco:'stele'},t3:{roof:'#6a5a48',roofTex:'slate',big:'#b8a48a'}}};
const BIGB={tc:1,castle:1,temple:1,wonder:1,market:1};
function onion(g,cx,cy,z,r,col){const p=PJ(cx,cy,z);const R=r*HW*1.4;g.fillStyle=shade(col,-.1);g.strokeStyle='#1c1410';g.lineWidth=1;g.beginPath();g.moveTo(p[0]-R*.55,p[1]);g.bezierCurveTo(p[0]-R*1.15,p[1]-R*.7,p[0]-R*.6,p[1]-R*1.5,p[0],p[1]-R*2.1);g.bezierCurveTo(p[0]+R*.6,p[1]-R*1.5,p[0]+R*1.15,p[1]-R*.7,p[0]+R*.55,p[1]);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(p[0]-R*.35,p[1]-R*.9,R*.18,R*.5,-.3,0,7);g.fill();g.strokeStyle='#d8b040';g.lineWidth=1.3;g.beginPath();g.moveTo(p[0],p[1]-R*2.1);g.lineTo(p[0],p[1]-R*2.1-9);g.moveTo(p[0]-3,p[1]-R*2.1-6);g.lineTo(p[0]+3,p[1]-R*2.1-6);g.stroke()}
function civDeco(g,type,st,col){const dc=st.deco;if(!dc||!BIGB[type])return;const d=B[type],w=d.w,h=d.h,zm=ZMX[type]||100;
 if(dc==='onion'){const pts=type==='tc'||type==='market'?[[w/2,h/2,.34]]:[[w/2,h/2,.42],[w*.22,h*.22,.22],[w*.78,h*.22,.22]];for(const [x,y,r] of pts){const z=zm*(r>.3?.6:.45);cyl(g,x,y,z-14,r*.55,14,st.big||st.wall,null,st.big||st.wall);onion(g,x,y,z,r,st.dome||'#3a7ac8')}}
 else if(dc==='spire'&&(type==='temple'||type==='wonder'||type==='castle')){const x=type==='castle'?w/2:w*.72,y=type==='castle'?h/2:h*.3;const z=zm*(type==='castle'?.55:.62);cyl(g,x,y,z-18,.2,18,st.big||st.stone,'stone',st.big);cone(g,x,y,z,.24,46,st.roof,st.roofTex);const p=PJ(x,y,z+46);g.strokeStyle='#d8b040';g.lineWidth=1.4;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],p[1]-10);g.moveTo(p[0]-3,p[1]-6);g.lineTo(p[0]+3,p[1]-6);g.stroke()}
 else if(dc==='minaret'&&(type==='temple'||type==='wonder')){for(const [x,y] of [[.25,.25],[w-.25,.25],[.25,h-.25],[w-.25,h-.25]].slice(0,type==='wonder'?4:2)){const hh=zm*.95;cyl(g,x,y,0,.13,hh,st.big||st.wall,'sand',st.big);cyl(g,x,y,hh*.72,.18,4,st.big||st.wall,null,shade(st.big||st.wall,.1));cone(g,x,y,hh,.15,20,st.dome||'#7a8088',null)}}
 else if(dc==='torons'){g.strokeStyle='#5a3a1e';g.lineWidth=2;g.lineCap='round';for(const z of [zm*.22,zm*.4]){for(let k=1;k<w*2;k++){const p=PJ(k/2,h+.02,z),q=PJ(k/2,h+.22,z+1);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}for(let k=1;k<h*2;k++){const p=PJ(w+.02,k/2,z),q=PJ(w+.22,k/2,z+1);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}}g.lineCap='butt';
  if(type==='wonder'||type==='temple')for(const [x,y] of [[.3,.3],[w-.3,.3],[.3,h-.3]]){cone(g,x,y,0,.32,zm*.75,st.wall,'sand')}}
 else if(dc==='stele'&&type==='wonder'){const x=w-.5,y=h-.5;box3(g,x-.25,y-.25,0,.5,.5,zm*.85,'#8a8070','stone','#9a9080');const p=PJ(x,y,zm*.85);g.fillStyle='#9a9080';g.beginPath();g.ellipse(p[0],p[1],10,5,0,Math.PI,0);g.fill()}}

const cliffC={};
function cliffSprite(v){const key=S.biome+v;if(cliffC[key])return cliffC[key];const w=70,h=54,c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);const r=mulberry(733+v*19);
 const pal=S.biome==='desert'?['#b8744a','#8a5034','#d89a68']:S.biome==='snow'?['#8e8e96','#6a6a74','#f2f4f8']:['#8a8478','#666058','#6f9a42'];const top=S.biome==='snow'?'#eef2f8':S.biome==='desert'?'#c8a068':'#6f9a42';
 const cx=35,by=h-10,hh=20+r()*6;const P=(x,y)=>[cx+(x-y)*32*.5,by-16+(x+y)*16*.5];
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(cx,by,30,9,0,0,7);g.fill();
 const L=[cx-32,by-16],R=[cx+32,by-16],F=[cx,by],T=[cx,by-32];
 // painted rock faces and a painted ground top when the textures are in
 const rk=typeof ptexImg==='function'?ptexImg('t_cliff'):null,tg=rk?ptexImg(S.biome==='snow'?'t_snow':S.biome==='desert'?'t_sand':'t_grass'):null;
 if(rk){const tint=S.biome==='desert'?'rgba(190,110,60,.28)':S.biome==='snow'?'rgba(200,210,235,.25)':null;
  const fc=(A,Bp,sh)=>{g.beginPath();g.moveTo(A[0],A[1]-hh);g.lineTo(Bp[0],Bp[1]-hh);g.lineTo(Bp[0],Bp[1]);g.lineTo(A[0],A[1]);g.closePath();ptexFill(g,rk,[A[0],A[1]-hh],[Bp[0],Bp[1]-hh],[A[0],A[1]],Math.hypot(Bp[0]-A[0],Bp[1]-A[1])/60,hh/60);if(tint){g.fillStyle=tint;g.fill()}g.fillStyle=`rgba(20,14,8,${sh})`;g.fill()};
  fc(L,F,.08);fc(F,R,.34);
  g.beginPath();g.moveTo(L[0],L[1]-hh);g.lineTo(T[0],T[1]-hh);g.lineTo(R[0],R[1]-hh);g.lineTo(F[0],F[1]-hh);g.closePath();if(tg)ptexFill(g,tg,[T[0],T[1]-hh],[R[0],R[1]-hh],[L[0],L[1]-hh],.35,.35);else{g.fillStyle=top;g.fill()}g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;g.stroke();
  c.w=w;c.h=h;const out=defineEdges(c,2,'#221a12');cliffC[key]=out;return out}
 g.fillStyle=pal[0];g.beginPath();g.moveTo(L[0],L[1]-hh);g.lineTo(F[0],F[1]-hh);g.lineTo(F[0],F[1]);g.lineTo(L[0],L[1]);g.closePath();g.fill();
 g.fillStyle=pal[1];g.beginPath();g.moveTo(F[0],F[1]-hh);g.lineTo(R[0],R[1]-hh);g.lineTo(R[0],R[1]);g.lineTo(F[0],F[1]);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.8;for(let k=1;k<4;k++){const yy=hh*k/4;g.beginPath();g.moveTo(L[0],L[1]-yy+(r()-.5)*2);g.lineTo(F[0],F[1]-yy+(r()-.5)*2);g.lineTo(R[0],R[1]-yy+(r()-.5)*2);g.stroke()}
 for(let k=0;k<6;k++){const t=r();const x=L[0]+(F[0]-L[0])*t,y=L[1]+(F[1]-L[1])*t-hh*r();g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*3,y+4+r()*4);g.stroke()}
 g.fillStyle=top;g.beginPath();g.moveTo(L[0],L[1]-hh);g.lineTo(T[0],T[1]-hh);g.lineTo(R[0],R[1]-hh);g.lineTo(F[0],F[1]-hh);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.stroke();
 c.w=w;c.h=h;const out=defineEdges(c,2,'#221a12');cliffC[key]=out;return out}
let sprNew=0;const SPR_MAX=5;
/* ---------- unit drawing (people & horses) ---------- */
const SKIN=['#e8bd96','#c18c62','#8a573a'],HAIR=['#5a3a22','#2a1c12','#8a5a2a','#1a1410'];
function seg2(g,x0,y0,x1,y1,w,col){g.lineCap='round';g.strokeStyle=shade(col,-.42);g.lineWidth=w+.6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
 const nx=-(y1-y0),ny=(x1-x0),l=Math.hypot(nx,ny)||1,ox=nx/l*w*.22,oy=ny/l*w*.22;const sx=ox<0||oy<0?1:-1;
 g.strokeStyle=shade(col,.32);g.globalAlpha=.75;g.lineWidth=w*.32;g.beginPath();g.moveTo(x0-Math.abs(ox)*.9,y0-Math.abs(oy)*.4);g.lineTo(x1-Math.abs(ox)*.9,y1-Math.abs(oy)*.4);g.stroke();
 g.strokeStyle=shade(col,-.3);g.globalAlpha=.5;g.lineWidth=w*.3;g.beginPath();g.moveTo(x0+Math.abs(ox),y0+Math.abs(oy)*.4);g.lineTo(x1+Math.abs(ox),y1+Math.abs(oy)*.4);g.stroke();g.globalAlpha=1}
function limb(g,x0,y0,a1,l1,a2,l2,w,col,col2){const x1=x0+Math.sin(a1)*l1,y1=y0+Math.cos(a1)*l1,x2=x1+Math.sin(a1+a2)*l2,y2=y1+Math.cos(a1+a2)*l2;
 if(w>0){seg2(g,x0,y0,x1,y1,w,col);seg2(g,x1,y1,x2,y2,w*.84,col2||col)}return[x2,y2,Math.atan2(x2-x1,y2-y1),x1,y1]}
function grad(g,x0,x1,c){const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,shade(c,.26));gr.addColorStop(.45,c);gr.addColorStop(1,shade(c,-.36));return gr}
function hand(g,x,y,sk){g.fillStyle=sk;g.beginPath();g.ellipse(x,y,.85,1,0,0,7);g.fill();g.strokeStyle=shade(sk,-.4);g.lineWidth=.35;g.stroke()}
function shoe(g,x,y,col){g.fillStyle=col;g.beginPath();g.moveTo(x-1.2,y-1.6);g.quadraticCurveTo(x+2.6,y-1.8,x+2.7,y-.3);g.lineTo(x-1.3,y-.1);g.closePath();g.fill();g.fillStyle='#120b06';g.fillRect(x-1.3,y-.45,4,.5);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-.6,y-1.55,1.8,.4)}
function weapon(g,k,h,col){const [x,y,a]=h;g.save();g.translate(x,y);g.rotate(-a);g.lineCap='round';
 const steel=(x0,y0,x1,y1,w)=>{g.strokeStyle='#6f767e';g.lineWidth=w+.5;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#e6eaee';g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=w*.3;g.beginPath();g.moveTo(x0-.25,y0);g.lineTo(x1-.25,y1);g.stroke()};
 const wood=(x0,y0,x1,y1,w)=>{g.strokeStyle='#3e2a18';g.lineWidth=w+.45;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#8a6440';g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
 switch(k){
 case 'sword':wood(0,-1,0,1.4,1.1);g.fillStyle='#c9a24a';g.beginPath();g.arc(0,-1.4,.6,0,7);g.fill();g.strokeStyle='#8a8f96';g.lineWidth=1.1;g.beginPath();g.moveTo(-2,1.6);g.lineTo(2,1.6);g.stroke();steel(0,1.9,0,10.5,1);g.fillStyle='#e6eaee';g.beginPath();g.moveTo(-.5,10.4);g.lineTo(0,11.8);g.lineTo(.5,10.4);g.fill();break;
 case 'bigsword':wood(0,-3,0,2,1.2);g.strokeStyle='#8a8f96';g.lineWidth=1.3;g.beginPath();g.moveTo(-2.8,2.1);g.lineTo(2.8,2.1);g.stroke();steel(0,2.4,0,14,1.3);break;
 case 'axe':wood(0,-2,0,9.5,1.05);g.fillStyle='#9aa1a8';g.beginPath();g.moveTo(-.4,6.4);g.lineTo(-3.9,5.4);g.quadraticCurveTo(-4.9,7.9,-3.9,10.6);g.lineTo(-.4,9.2);g.fill();g.strokeStyle='#e8ecef';g.lineWidth=.5;g.beginPath();g.moveTo(-3.9,5.6);g.quadraticCurveTo(-4.7,8,-3.9,10.4);g.stroke();break;
 case 'pick':wood(0,-2,0,9,1.05);g.strokeStyle='#5f666d';g.lineWidth=1.6;g.beginPath();g.moveTo(-4.6,7.3);g.quadraticCurveTo(0,10.6,4.6,7.3);g.stroke();g.strokeStyle='#c8cdd2';g.lineWidth=.6;g.beginPath();g.moveTo(-4.4,7.1);g.quadraticCurveTo(0,10,4.4,7.1);g.stroke();break;
 case 'ham':wood(0,-1,0,7,1.05);g.fillStyle='#7a8087';g.fillRect(-2.6,6.2,5.2,2.6);g.fillStyle='#b9bec4';g.fillRect(-2.6,6.2,5.2,.8);break;
 case 'hoe':wood(0,-5,0,10,1);g.fillStyle='#8a9096';g.fillRect(-.6,9.5,3.6,1.6);break;
 case 'basket':g.fillStyle='#9c7440';g.beginPath();g.ellipse(0,2.6,3.1,2.3,0,0,7);g.fill();g.strokeStyle='#c49a5a';g.lineWidth=.45;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(k,1);g.lineTo(k*1.1,4.6);g.stroke()}g.strokeStyle='#5a3e1c';g.lineWidth=.6;g.beginPath();g.ellipse(0,2.6,3.1,2.3,0,0,7);g.stroke();
  for(const [bx,by,c] of [[-1.2,1.2,'#b02a40'],[.2,.8,'#d23a50'],[1.3,1.3,'#9a1f35']]){g.fillStyle=c;g.beginPath();g.arc(bx,by,.95,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.5)';g.fillRect(.1,.4,.4,.4);break;
 case 'spear':wood(0,-9,0,15,1.05);g.fillStyle='#6f767e';g.beginPath();g.moveTo(0,20);g.lineTo(-1.5,15);g.lineTo(1.5,15);g.fill();g.fillStyle='#eef1f4';g.beginPath();g.moveTo(0,19.4);g.lineTo(-.9,15.3);g.lineTo(0,15.3);g.fill();break;
 case 'katana':g.strokeStyle='#1a1a1a';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-2);g.lineTo(0,1.6);g.stroke();g.fillStyle='#c9a24a';g.fillRect(-1.4,1.4,2.8,.6);g.strokeStyle='#eef1f4';g.lineWidth=1;g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(.8,7,0,12.5);g.stroke();break;
 case 'axe2':wood(0,-1,0,9.5,1.1);g.fillStyle='#9aa1a8';g.beginPath();g.moveTo(-.4,5.6);g.quadraticCurveTo(-5.4,5,-4.6,11.4);g.lineTo(-.4,9.6);g.fill();g.strokeStyle='#e8ecef';g.lineWidth=.5;g.beginPath();g.moveTo(-4.4,6.4);g.quadraticCurveTo(-5.2,9,-4.5,11.2);g.stroke();break;
 case 'javelin':wood(0,-6,0,12,.9);g.fillStyle='#dfe3e7';g.beginPath();g.moveTo(0,15);g.lineTo(-.9,12);g.lineTo(.9,12);g.fill();break;
 case 'staff':wood(0,-9,0,11,1);g.fillStyle='#e8c15a';g.beginPath();g.arc(0,-9.6,1,0,7);g.fill();break;
 case 'lance':wood(0,-7,0,22,1.3);g.fillStyle='#e6eaee';g.beginPath();g.moveTo(0,25);g.lineTo(-1.2,21.5);g.lineTo(1.2,21.5);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(.6,19.5);g.quadraticCurveTo(3,18.8,5.2,16.4);g.lineTo(.6,15.6);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(.6,15.8,1.4,3);break}
 g.restore()}
function face_(g,hx,hy,sk,o){const {fem,hair,beard,hat}=o;
 g.fillStyle=shade(sk,-.18);g.beginPath();g.moveTo(hx-1,hy+1.4);g.lineTo(hx+.8,hy+1.6);g.lineTo(hx+.7,hy+3.4);g.lineTo(hx-1,hy+3.4);g.fill();
 const gr=g.createRadialGradient(hx+.4,hy-.8,.3,hx,hy,2.6);gr.addColorStop(0,shade(sk,.18));gr.addColorStop(.7,sk);gr.addColorStop(1,shade(sk,-.3));g.fillStyle=gr;
 g.beginPath();g.ellipse(hx,hy,1.95,2.3,0,0,7);g.fill();
 g.fillStyle=sk;g.beginPath();g.moveTo(hx+1.6,hy-1.2);g.quadraticCurveTo(hx+2.25,hy-.6,hx+2.15,hy+.1);g.lineTo(hx+2.7,hy+.75);g.lineTo(hx+2,hy+.95);g.quadraticCurveTo(hx+2.1,hy+1.5,hx+1.7,hy+1.75);g.quadraticCurveTo(hx+1.2,hy+2.3,hx+.4,hy+2.25);g.lineTo(hx+.2,hy+1);g.closePath();g.fill();
 g.strokeStyle=shade(sk,-.38);g.lineWidth=.3;g.beginPath();g.moveTo(hx+2.6,hy+.75);g.lineTo(hx+2,hy+.95);g.stroke();g.beginPath();g.moveTo(hx+1.55,hy+1.45);g.lineTo(hx+1.95,hy+1.4);g.stroke();
 g.fillStyle=shade(sk,-.28);g.beginPath();g.ellipse(hx-.45,hy+.3,.5,.75,0,0,7);g.fill();
 g.fillStyle='#f4efe6';g.beginPath();g.ellipse(hx+1.35,hy-.25,.42,.28,0,0,7);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(hx+1.5,hy-.25,.2,0,7);g.fill();
 g.strokeStyle=hair;g.lineWidth=.42;g.beginPath();g.moveTo(hx+.9,hy-.82);g.lineTo(hx+1.95,hy-.72);g.stroke();
 g.fillStyle='rgba(200,90,80,.25)';g.beginPath();g.arc(hx+1,hy+.85,.6,0,7);g.fill();
 if(beard){g.fillStyle=hair;g.beginPath();g.moveTo(hx-.3,hy+.6);g.quadraticCurveTo(hx+.3,hy+2.9,hx+1.6,hy+2.25);g.quadraticCurveTo(hx+2.1,hy+1.6,hx+2,hy+1.25);g.lineTo(hx+1.2,hy+1.25);g.quadraticCurveTo(hx+.8,hy+.8,hx+.2,hy+.3);g.fill()}
 if(!hat){g.fillStyle=hair;g.beginPath();g.moveTo(hx+1.7,hy-1.1);g.quadraticCurveTo(hx+1.2,hy-2.75,hx-.4,hy-2.55);g.quadraticCurveTo(hx-2.3,hy-2.2,hx-2.15,hy+.2);g.quadraticCurveTo(hx-2,hy+1.4,hx-1.1,hy+1.5);g.lineTo(hx-.9,hy-.6);g.quadraticCurveTo(hx+.3,hy-1.7,hx+1.7,hy-1.1);g.fill();
  g.strokeStyle=shade(hair,.3);g.lineWidth=.25;g.beginPath();for(let k=0;k<4;k++){g.moveTo(hx-1.5+k*.7,hy-2.2);g.quadraticCurveTo(hx-1.8+k*.5,hy-1,hx-1.9+k*.3,hy+.3)}g.stroke()}}
function person(g,o){const {an=0,state='idle',col,fem=false,skin=0,kind='vil',swing=0,tool=null,carry=0,ct=null,mounted=false}=o;const ov=o.ov||{};
 const walk=state==='walk',work=state==='work',atk=state==='atk';const s=Math.sin(an),c=Math.cos(an);
 const sk=SKIN[skin%3],hair=HAIR[(skin*3+(fem?1:0))%4];const armored=ov.armored??(kind!=='vil'&&kind!=='archer'&&kind!=='monk');const mail='#8f959c',tunic=ov.tunic||(kind==='vil'?shade(col,.12):col);
 const pants=kind==='vil'?(fem?'#6a4a34':'#6b5238'):armored?'#5c6168':'#5b4a34',boots=armored?'#3a2c20':'#4a3322',sleeve=armored?mail:kind==='archer'?'#5e6b3a':(kind==='vil'?shade(col,.3):tunic);
 const hipY=mounted?-14:-11.2,shY=mounted?-21.5:-18.1,bob=walk&&!mounted?Math.abs(c)*.35:0;g.translate(0,-bob);
 if(mounted){const e=limb(g,-.4,hipY,-1.25,4.6,1.35,4.9,2.2,pants);shoe(g,e[0],e[1]+.6,boots)}
 else{const la=walk?s*.5:0,lb=walk?-s*.5:0,ka=walk?Math.max(0,c)*.75:.04,kb=walk?Math.max(0,-c)*.75:.04;
  for(const [a,k,dk] of [[lb,kb,-.2],[la,ka,0]]){const pc=dk?shade(pants,-.25):pants;const e=limb(g,dk,hipY,a,5.45,-k,4.6,2.15,pc,pc);if(armored||kind==='vil'&&!fem){g.strokeStyle=dk?shade(boots,-.3):boots;g.lineWidth=2;g.lineCap='round';g.beginPath();const t=.62;g.moveTo(e[0]+(e[3]-e[0])*t,e[1]+(e[4]-e[1])*t);g.lineTo(e[0],e[1]-.4);g.stroke()}shoe(g,e[0]-.3,e[1]+1.05,dk?shade(boots,-.3):boots)}}
 let fa=walk?-s*.45:.12,fe=-.3;if(work){fa=2.2-Math.max(0,Math.sin(an))*1.3;fe=-.3}if(kind==='archer'){fa=1.45;fe=-.55}if(kind==='xbow'){fa=1.3;fe=-.9}if(kind==='spear'){fa=1.0+(atk?swing*.6:0);fe=-.7}
 const farH=limb(g,-.9,shY+.8,fa,4.1,fe,3.9,1.75,shade(sleeve,-.28),armored?shade(mail,-.28):shade(sleeve,-.28));hand(g,farH[0],farH[1],shade(sk,-.15));
 if(carry&&ct){const cc={wood:'#8a5c32',gold:'#f0c43c',stone:'#a9a9a9',food:'#c23a3a'}[ct]||'#aaa';g.fillStyle='#a88a5c';g.beginPath();g.ellipse(-3.3,shY+3.8,2.4,3.3,-.2,0,7);g.fill();g.strokeStyle='#6a5232';g.lineWidth=.4;g.stroke();g.fillStyle=cc;g.beginPath();g.ellipse(-3.3,shY+1.5,2,1.4,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(-3.8,shY+1.2,.6,0,7);g.fill()}
 if(kind==='archer'||kind==='xbow'){g.save();g.translate(-2.7,shY+2.8);g.rotate(-.35);g.fillStyle='#5a3b22';g.fillRect(-1.25,-3,2.5,6.8);g.fillStyle='#7a5432';g.fillRect(-1.25,-3,.8,6.8);for(let k=0;k<3;k++){g.fillStyle=k===1?'#e8e0cc':'#c8b890';g.fillRect(-1+k*.8,-4.4,.6,1.6)}g.restore()}
 if(ov.cape){g.fillStyle=shade(col,-.3);g.beginPath();g.moveTo(-2.4,shY);g.quadraticCurveTo(-5.6,hipY,-4.8,mounted?hipY+2.5:-1);g.lineTo(-.8,mounted?hipY+2.5:-1.4);g.lineTo(1.4,shY);g.closePath();g.fill();g.strokeStyle='#e8c15a';g.lineWidth=.4;g.stroke()}
 const bot=fem&&!mounted?-1.3:hipY+3.2;const base=armored?mail:tunic;
 g.fillStyle=grad(g,-3,3,base);g.beginPath();g.moveTo(-2.9,shY+.2);g.quadraticCurveTo(-1.4,shY-.9,0,shY-.8);g.quadraticCurveTo(1.6,shY-.9,2.9,shY+.3);g.quadraticCurveTo(2.6,shY+3.4,2.05,hipY-.4);g.lineTo(fem?3.6:3,bot);g.quadraticCurveTo(0,bot+.7,fem?-3.6:-3,bot);g.lineTo(-2.05,hipY-.4);g.quadraticCurveTo(-2.6,shY+3.4,-2.9,shY+.2);g.closePath();g.fill();
 g.save();g.clip();const rg=g.createRadialGradient(-1.6,shY+1.4,.4,-.5,shY+3,7);rg.addColorStop(0,'rgba(255,255,255,.22)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(-4,shY-2,8,bot-shY+3);
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=.35;g.beginPath();g.moveTo(-1,hipY+.8);g.quadraticCurveTo(-1.3,bot-1,-1.8,bot);g.moveTo(1,hipY+.8);g.quadraticCurveTo(1.4,bot-1,1.7,bot);g.moveTo(-1.4,shY+2.2);g.quadraticCurveTo(0,shY+3,1.6,shY+2.2);g.stroke();
 if(armored){g.fillStyle='rgba(40,44,50,.35)';for(let yy=shY+.8;yy<bot;yy+=.9)for(let xx=-2.8+((yy*10|0)%2)*.45;xx<2.9;xx+=.9)g.fillRect(xx,yy,.42,.42);g.fillStyle='rgba(255,255,255,.18)';for(let yy=shY+1.1;yy<hipY;yy+=.9)g.fillRect(-2.2,yy,.4,.3)}
 g.restore();g.strokeStyle='rgba(20,12,6,.55)';g.lineWidth=.45;g.stroke();
 if(armored){g.fillStyle=grad(g,-1.9,1.9,col);g.beginPath();g.moveTo(-1.9,shY+.5);g.lineTo(1.9,shY+.5);g.lineTo(1.7,bot+.8);g.lineTo(0,bot+1.3);g.lineTo(-1.7,bot+.8);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.5)';g.lineWidth=.4;g.stroke();
  g.strokeStyle='#e8cf7a';g.lineWidth=.55;g.beginPath();g.moveTo(0,shY+1.6);g.lineTo(0,shY+4.4);g.moveTo(-1,shY+2.6);g.lineTo(1,shY+2.6);g.stroke();
  if(kind==='champ'){g.fillStyle='#b9c0c7';g.beginPath();g.ellipse(-2.4,shY+.6,1.5,1.1,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-3,shY,.8,.6)}}
 else if(kind==='vil'){g.fillStyle=sk;g.beginPath();g.moveTo(-.9,shY-.6);g.lineTo(.9,shY-.6);g.lineTo(0,shY+1.3);g.closePath();g.fill();
  if(!fem){g.fillStyle='#8a6a45';g.beginPath();g.moveTo(-1.7,hipY-1.4);g.lineTo(2.3,hipY-1.4);g.lineTo(2.5,bot+.2);g.lineTo(-1.3,bot+.2);g.closePath();g.fill();g.strokeStyle='rgba(40,25,10,.4)';g.lineWidth=.35;g.stroke()}
  else{g.fillStyle='#f1ead8';g.beginPath();g.moveTo(-1.3,hipY-1.4);g.lineTo(1.9,hipY-1.4);g.lineTo(2.5,bot-.4);g.lineTo(-1,bot-.4);g.closePath();g.fill();g.strokeStyle='rgba(120,100,70,.4)';g.lineWidth=.35;g.stroke()}}
 g.fillStyle='#3a2716';g.fillRect(-2.2,hipY-1,4.4,1.1);g.fillStyle='#d8b45a';g.fillRect(.4,hipY-1.05,1,1.2);g.fillStyle='#6a4a2a';g.beginPath();g.ellipse(-1.6,hipY+.6,.9,1.1,0,0,7);g.fill();
 const hx=.3,hy=shY-2.8;g.save();g.translate(hx,hy+2);g.scale(.85,.85);g.translate(-hx,-hy-2);const hatK=ov.hat!==undefined?ov.hat:(kind==='vil'?(fem?'scarf':null):kind);const beard=!fem&&(skin===0||skin===3||kind==='knight');
 face_(g,hx,hy,sk,{fem,hair,beard,hat:!!hatK&&hatK!=='crown'});
 if(ov.paint){g.strokeStyle='#2f5fb8';g.lineWidth=.45;g.beginPath();g.moveTo(hx+.4,hy-1.6);g.lineTo(hx+1.8,hy+.2);g.moveTo(hx-.4,hy-.8);g.lineTo(hx+1,hy+1.6);g.stroke()}
 const steelG=(x0,x1)=>{const gr2=g.createLinearGradient(x0,0,x1,0);gr2.addColorStop(0,'#e8ecef');gr2.addColorStop(.4,'#a7adb4');gr2.addColorStop(1,'#5c6269');return gr2};
 if(hatK==='hood'){g.fillStyle=ov.tunic||'#6b4a2e';g.beginPath();g.moveTo(hx+1.6,hy-1.6);g.quadraticCurveTo(hx+.6,hy-3.4,hx-1,hy-3);g.quadraticCurveTo(hx-3,hy-2.2,hx-2.8,hy+1);g.quadraticCurveTo(hx-2.6,hy+3,hx-1,hy+3.4);g.lineTo(hx-.4,hy+1.6);g.quadraticCurveTo(hx-.8,hy-1,hx+1.6,hy-1.6);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.35;g.stroke()}
 else if(hatK==='crown'){g.fillStyle='#e8c15a';g.beginPath();g.moveTo(hx-2,hy-2);g.lineTo(hx-2,hy-3.6);g.lineTo(hx-1.2,hy-2.8);g.lineTo(hx-.2,hy-4);g.lineTo(hx+.8,hy-2.8);g.lineTo(hx+1.8,hy-3.6);g.lineTo(hx+1.9,hy-2);g.closePath();g.fill();g.strokeStyle='#8a6a20';g.lineWidth=.3;g.stroke();g.fillStyle='#d23a3a';g.beginPath();g.arc(hx,hy-2.6,.4,0,7);g.fill()}
 else if(hatK==='kabuto'){g.fillStyle='#2a2a30';g.beginPath();g.arc(hx,hy-.7,2.5,Math.PI,0);g.fill();g.fillStyle='#3a3a44';g.beginPath();g.moveTo(hx-3.2,hy+.2);g.lineTo(hx+2.4,hy-.4);g.lineTo(hx+2.2,hy+.3);g.lineTo(hx-3,hy+1.4);g.closePath();g.fill();g.strokeStyle='#d8b04a';g.lineWidth=.6;g.beginPath();g.moveTo(hx+.4,hy-2.8);g.quadraticCurveTo(hx+2.2,hy-4.6,hx+3,hy-5.4);g.moveTo(hx-.2,hy-2.8);g.quadraticCurveTo(hx-1.6,hy-4.6,hx-2.4,hy-5.4);g.stroke()}
 else if(hatK==='turban'){g.fillStyle='#efe8d6';g.beginPath();g.ellipse(hx-.1,hy-1.6,2.7,1.8,0,0,7);g.fill();g.strokeStyle='rgba(120,100,70,.5)';g.lineWidth=.35;g.beginPath();g.moveTo(hx-2.5,hy-1.8);g.quadraticCurveTo(hx,hy-.6,hx+2.5,hy-2);g.stroke();g.fillStyle='#a7adb4';g.beginPath();g.arc(hx,hy-3,1,0,7);g.fill()}
 else if(hatK==='fur'){g.fillStyle='#6a5038';g.beginPath();g.moveTo(hx+1.8,hy-1.2);g.quadraticCurveTo(hx+.6,hy-3.6,hx-1.2,hy-3.2);g.quadraticCurveTo(hx-3.4,hy-2.4,hx-3,hy+1.6);g.quadraticCurveTo(hx-3.4,hy+4,hx-2.2,hy+5);g.lineTo(hx-1,hy+1.4);g.quadraticCurveTo(hx-.8,hy-1.2,hx+1.8,hy-1.2);g.fill();g.strokeStyle='#8a6e50';g.lineWidth=.4;for(let k=0;k<5;k++){g.beginPath();g.moveTo(hx-2.8+k*.9,hy-2.8);g.lineTo(hx-3+k*.9,hy-1.6);g.stroke()}}
 else if(hatK==='cap'){g.fillStyle='#7a4a2a';g.beginPath();g.arc(hx,hy-.9,2.45,Math.PI,0);g.fill();g.fillStyle='#c9a87a';g.fillRect(hx-2.6,hy-1.1,5.2,1);g.fillStyle=col;g.beginPath();g.moveTo(hx,hy-3.3);g.lineTo(hx+.6,hy-4.6);g.lineTo(hx+1,hy-3.2);g.fill()}
 else if(hatK==='cap2'){g.fillStyle='#3f5a2a';g.beginPath();g.moveTo(hx-2.6,hy-.6);g.quadraticCurveTo(hx-1,hy-3.8,hx+2.8,hy-1.4);g.lineTo(hx+2.6,hy-.8);g.closePath();g.fill();g.strokeStyle='#c83a3a';g.lineWidth=.55;g.beginPath();g.moveTo(hx-1.4,hy-2.4);g.lineTo(hx-3.6,hy-4.6);g.stroke()}
 else if(hatK==='cap3'){g.fillStyle=col;g.beginPath();g.ellipse(hx-.2,hy-2,3,1.2,-.15,0,7);g.fill();g.strokeStyle='#efe6d0';g.lineWidth=.7;g.beginPath();g.moveTo(hx-1,hy-2.6);g.quadraticCurveTo(hx-3.6,hy-5,hx-4.6,hy-2.6);g.stroke()}
 else if(hatK==='scarf'){g.fillStyle='#ece3cc';g.beginPath();g.moveTo(hx+1.75,hy-1.3);g.quadraticCurveTo(hx+.9,hy-3.1,hx-.6,hy-2.9);g.quadraticCurveTo(hx-2.6,hy-2.4,hx-2.5,hy+.4);g.quadraticCurveTo(hx-2.6,hy+2.8,hx-1.6,hy+3.4);g.lineTo(hx-.6,hy+1.6);g.quadraticCurveTo(hx-.9,hy-.6,hx+1.75,hy-1.3);g.fill();g.strokeStyle='rgba(110,90,60,.45)';g.lineWidth=.35;g.stroke();g.beginPath();g.moveTo(hx-1.6,hy-1.8);g.quadraticCurveTo(hx-2,hy+.5,hx-1.4,hy+2.6);g.stroke()}
 else if(hatK==='archer'){g.fillStyle='#4e5a2e';g.beginPath();g.moveTo(hx-2.7,hy+2.8);g.lineTo(hx-2.6,hy-1.2);g.quadraticCurveTo(hx-1,hy-4.4,hx+2.4,hy-1.6);g.lineTo(hx+2,hy-1);g.quadraticCurveTo(hx,hy-1.8,hx-.9,hy+2.8);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.moveTo(hx-1.8,hy-2);g.quadraticCurveTo(hx-.5,hy-3.4,hx+1.2,hy-2.2);g.lineTo(hx-1.4,hy-1.2);g.fill();g.strokeStyle='#e8e0cc';g.lineWidth=.55;g.beginPath();g.moveTo(hx-1,hy-2.8);g.lineTo(hx-3.4,hy-5.6);g.stroke()}
 else if(hatK==='spear'||hatK==='xbow'){g.fillStyle=steelG(hx-2.4,hx+2.4);g.beginPath();g.arc(hx,hy-.9,2.35,Math.PI,0);g.fill();g.fillStyle=steelG(hx-3.8,hx+3.8);g.beginPath();g.ellipse(hx,hy-.8,3.8,.85,0,0,7);g.fill();g.strokeStyle='#4a5056';g.lineWidth=.35;g.stroke();g.fillStyle='#8f959c';g.fillRect(hx-2.2,hy-.2,1.2,2.6)}
 else if(hatK==='champ'||hatK==='knight'){g.fillStyle=steelG(hx-2.5,hx+2.6);rr(g,hx-2.45,hy-2.9,5.1,5.3,1.1);g.fill();g.strokeStyle='#4a5056';g.lineWidth=.35;g.stroke();g.fillStyle='#16161a';g.fillRect(hx+.2,hy-.9,2.4,.6);g.fillStyle='#22222a';for(let k=0;k<3;k++)g.fillRect(hx+1.2+k*.5,hy+.5,.25,.8);
  g.fillStyle=col;g.beginPath();g.moveTo(hx-.2,hy-2.9);g.quadraticCurveTo(hx-3.6,hy-6.2,hx-4.6,hy-1.6);g.quadraticCurveTo(hx-2.2,hy-4,hx+.5,hy-2.9);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(hx-.6,hy-3.2);g.quadraticCurveTo(hx-2.6,hy-5,hx-3.4,hy-3.8);g.lineTo(hx-.6,hy-3);g.fill()}
 else if(hatK){g.fillStyle=steelG(hx-2.5,hx+2.5);g.beginPath();g.arc(hx,hy-.6,2.5,Math.PI*1.02,Math.PI*1.98);g.lineTo(hx+2.45,hy+.1);g.lineTo(hx-2.45,hy+.1);g.closePath();g.fill();g.strokeStyle='#4a5056';g.lineWidth=.35;g.stroke();g.fillStyle='#8f959c';g.fillRect(hx+1.6,hy-.7,.7,2.6);
  g.fillStyle='#8a9097';g.beginPath();g.moveTo(hx-2.5,hy);g.lineTo(hx-1,hy);g.lineTo(hx-.6,hy+3.2);g.lineTo(hx-2.6,hy+3.4);g.closePath();g.fill();g.fillStyle='rgba(40,44,50,.35)';for(let yy=hy+.3;yy<hy+3.2;yy+=.8)for(let xx=hx-2.4;xx<hx-.9;xx+=.8)g.fillRect(xx,yy,.38,.38)}
 g.restore();
 if(ov.shield??(kind==='militia'||kind==='champ'||kind==='scout')){g.save();g.translate(-.3,shY+4.6);const sg=g.createLinearGradient(-3,0,3,0);sg.addColorStop(0,shade(col,.3));sg.addColorStop(.5,col);sg.addColorStop(1,shade(col,-.35));g.fillStyle=sg;g.beginPath();g.moveTo(-2.9,-3.4);g.quadraticCurveTo(0,-4.1,2.9,-3.4);g.quadraticCurveTo(3,2,0,4.9);g.quadraticCurveTo(-3,2,-2.9,-3.4);g.fill();g.strokeStyle='#c9ae72';g.lineWidth=.75;g.stroke();
  g.strokeStyle='rgba(255,240,200,.8)';g.lineWidth=.6;g.beginPath();g.moveTo(0,-3.2);g.lineTo(0,4.2);g.moveTo(-2.4,-1);g.lineTo(2.4,-1);g.stroke();g.fillStyle='#d8c08a';g.beginPath();g.arc(0,-1,.8,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-.3,-1.3,.35,.35);g.restore()}
 let na=walk?s*.45:-.1,ne=-.3,item=null;
 if(kind==='vil'){item=tool==='hoe'&&ct==='food'&&!work?null:tool;if(work){const k=Math.max(0,Math.sin(an));na=tool==='hoe'?1.0+k*.8:2.6-k*1.6;ne=-.5}if(tool==='hoe'&&ct==='food'){item='basket';na=.9;ne=-.9}}
 else if(kind==='militia'||kind==='champ'){item=kind==='champ'?'bigsword':'sword';na=atk?2.7-swing*2.1:.5;ne=atk?-.4:-1.1}
 else if(kind==='spear'){item='spear';na=atk?1.2+swing*.5:1.0;ne=-.9}
 else if(kind==='archer'){na=1.5;ne=0}else if(kind==='xbow'){na=1.35;ne=-.8}
 else if(kind==='scout'){item='sword';na=atk?2.6-swing*2:.6;ne=-1}else if(kind==='knight'){item='lance';na=1.1+(atk?swing*.3:0);ne=-1}
 const nh=limb(g,.6,shY+.8,na,4.1,ne,3.9,1.95,sleeve,armored?mail:(kind==='vil'?sk:sleeve));
 if(ov.wpn){item=ov.wpn;if(item==='javelin'){na=atk?2.5-swing*1.6:1.1;ne=-1}else if(item==='spear'){na=1;ne=-.9}else if(item==='staff'){na=.35;ne=-.7}else{na=atk?2.7-swing*2.1:.5;ne=atk?-.4:-1.1}}
 if(item){const lv=kind==='spear'||kind==='knight'||item==='spear'||item==='lance';weapon(g,item,[nh[0],nh[1],lv?Math.PI/2+.05:nh[2]],col)}
 hand(g,nh[0],nh[1],armored?'#6e737a':sk);
 if(kind==='archer'){const x=nh[0]+.6,y=nh[1],BR=ov.longbow?8.8:6.6;g.lineCap='round';g.strokeStyle='#3e2a18';g.lineWidth=1.7;g.beginPath();g.arc(x-3,y,BR,-1.15,1.15);g.stroke();g.strokeStyle='#8a6440';g.lineWidth=1.1;g.beginPath();g.arc(x-3,y,BR,-1.15,1.15);g.stroke();
  g.strokeStyle='#efe6d0';g.lineWidth=.4;g.beginPath();g.moveTo(x-3+6.6*Math.cos(-1.15),y+6.6*Math.sin(-1.15));g.lineTo(farH[0],farH[1]);g.lineTo(x-3+6.6*Math.cos(1.15),y+6.6*Math.sin(1.15));g.stroke();
  if(!atk||swing>.3){g.strokeStyle='#7a5a34';g.lineWidth=.7;g.beginPath();g.moveTo(farH[0],farH[1]);g.lineTo(x+3.6,y);g.stroke();g.fillStyle='#c8cdd2';g.beginPath();g.moveTo(x+4.6,y);g.lineTo(x+3.4,y-.6);g.lineTo(x+3.4,y+.6);g.fill()}}
 if(kind==='xbow'){g.save();g.translate(nh[0],nh[1]);g.fillStyle='#5a3b22';g.fillRect(-6,-.8,9,1.6);g.fillStyle='#8a6440';g.fillRect(-6,-.8,9,.6);g.strokeStyle='#3e2a18';g.lineWidth=1.3;g.beginPath();g.moveTo(2.6,-4);g.quadraticCurveTo(4.2,0,2.6,4);g.stroke();g.strokeStyle='#efe6d0';g.lineWidth=.4;g.beginPath();g.moveTo(2.6,-4);g.lineTo(-1,0);g.lineTo(2.6,4);g.stroke();g.restore()}
 g.translate(0,bob)}
function horse(g,o){const {an=0,walk=false,coat='#7a5232',col,knight=false}=o;const s=Math.sin(an*1.2);const dk=shade(coat,-.38),mane=shade(coat,-.6),lt=shade(coat,.25);
 const leg=(x,y,p,far,front)=>{const a=walk?p*.55:0,k=walk?Math.max(0,p)*.85:.06;const lc=far?dk:coat;const e=limb(g,x,y,a,5,front?-k:k,4.8,far?2:2.4,lc,lc);g.fillStyle='#1c140d';g.beginPath();g.moveTo(e[0]-1.2,e[1]+.2);g.lineTo(e[0]+1.4,e[1]+.2);g.lineTo(e[0]+1.1,e[1]-1.2);g.lineTo(e[0]-1,e[1]-1.2);g.fill();if(!far){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(e[0]-.9,e[1]-2.4,1.8,.9)}};
 leg(-6.2,-9.6,s,true,false);leg(5,-10,-s,true,true);
 g.strokeStyle=mane;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(-8.8,-13.2);g.quadraticCurveTo(-12.4,-11+(walk?s:0),-11.4,-4.6);g.stroke();g.strokeStyle=shade(mane,.25);g.lineWidth=.6;g.beginPath();g.moveTo(-9.6,-12.6);g.quadraticCurveTo(-12,-10,-11.2,-5.6);g.stroke();
 const gr=g.createLinearGradient(0,-16.5,0,-6.5);gr.addColorStop(0,lt);gr.addColorStop(.5,coat);gr.addColorStop(1,dk);g.fillStyle=gr;
 g.beginPath();g.moveTo(-9.2,-12);g.quadraticCurveTo(-9.4,-16,-5,-15.8);g.quadraticCurveTo(0,-15,4.6,-16);g.quadraticCurveTo(7.5,-20,10.4,-22.6);g.lineTo(13.4,-21.2);g.quadraticCurveTo(11.2,-17.5,9.6,-12.5);g.quadraticCurveTo(9,-8.4,5.6,-8);g.quadraticCurveTo(0,-7,-5,-7.6);g.quadraticCurveTo(-9.2,-8,-9.2,-12);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.55)';g.lineWidth=.5;g.stroke();
 g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(-5.6,-12.6,3,2.4,-.2,0,7);g.fill();g.beginPath();g.ellipse(5.6,-12.4,2.4,2.6,.3,0,7);g.fill();
 g.fillStyle=gr;g.beginPath();g.moveTo(10,-23.3);g.quadraticCurveTo(14.6,-22.7,16.9,-18.7);g.quadraticCurveTo(16.6,-16.9,14.8,-17.3);g.quadraticCurveTo(12.6,-18.8,10.4,-19.6);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.55)';g.stroke();
 g.fillStyle=dk;g.beginPath();g.moveTo(10.5,-23.1);g.lineTo(11.2,-25.9);g.lineTo(12.2,-22.7);g.fill();g.fillStyle='#0e0a08';g.beginPath();g.arc(12.7,-21.3,.6,0,7);g.fill();g.fillStyle='#fff';g.fillRect(12.6,-21.6,.25,.25);g.beginPath();g.fillStyle='#0e0a08';g.arc(16.1,-18.1,.42,0,7);g.fill();
 g.strokeStyle=mane;g.lineWidth=1.9;g.beginPath();g.moveTo(10.2,-23.1);g.quadraticCurveTo(7,-20,4.8,-15.8);g.stroke();
 if(knight){g.fillStyle=grad(g,-9,9,col);g.beginPath();g.moveTo(-8.6,-14);g.quadraticCurveTo(-1,-16.6,7.2,-15);g.lineTo(9,-8.4);for(let k=0;k<6;k++)g.lineTo(7.8-k*3.3,-6.6+(k%2)*1);g.lineTo(-9.2,-8.4);g.closePath();g.fill();g.strokeStyle='#e8d090';g.lineWidth=.6;g.stroke();
  g.strokeStyle='rgba(255,240,200,.7)';g.lineWidth=.5;g.beginPath();g.moveTo(-1,-15);g.lineTo(-1,-8);g.moveTo(-3,-12);g.lineTo(1,-12);g.stroke();
  g.fillStyle='#b9bec4';g.beginPath();g.moveTo(10,-23.3);g.quadraticCurveTo(14.6,-22.6,16.5,-19.3);g.lineTo(13,-20.6);g.closePath();g.fill()}
 else{g.fillStyle=grad(g,-4,3,col);g.fillRect(-4.2,-15.6,6.8,4.4);g.strokeStyle='#e8d090';g.lineWidth=.5;g.strokeRect(-4.2,-15.6,6.8,4.4);g.fillStyle='#4a2f1a';g.beginPath();g.moveTo(-3.6,-15.6);g.quadraticCurveTo(-1,-17.2,2,-15.6);g.lineTo(2,-15);g.lineTo(-3.6,-15);g.fill()}
 g.strokeStyle='#3a2716';g.lineWidth=.55;g.beginPath();g.moveTo(15.8,-18.5);g.lineTo(2.2,-17.4);g.stroke();
 leg(-4.2,-9.4,-s,false,false);leg(7,-10,s,false,true)}

const LOOK={spy:{k:'monk',ov:{hat:'hood',tunic:'#2a2a30',armored:false,wpn:'sword',shield:false}},villager:{k:'vil'},spear:{k:'spear'},archer:{k:'archer'},militia:{k:'militia'},xbow:{k:'xbow'},champ:{k:'champ'},
 king:{k:'champ',ov:{hat:'crown',cape:1,wpn:'sword',shield:true,tunic:'#6a2a7a'}},
 monk:{k:'monk',fem:1,ov:{hat:'hood',tunic:'#6b4a2e',armored:false,wpn:'staff',shield:false}},
 longbow:{k:'archer',ov:{longbow:1,hat:'cap2'}},landsknecht:{k:'champ',ov:{hat:'cap3',armored:false,tunic:null,wpn:'bigsword',shield:false}},
 berserker:{k:'militia',ov:{hat:'fur',armored:false,wpn:'axe2',shield:true}},woad:{k:'militia',ov:{hat:null,armored:false,paint:1,wpn:'sword',shield:true}},
 samurai:{k:'champ',ov:{hat:'kabuto',wpn:'katana',shield:false}},chukonu:{k:'xbow',ov:{hat:'cap'}},arquebus:{k:'xbow',ov:{hat:'kettle',armored:true}},musketeer:{k:'xbow',ov:{hat:'cap2',armored:false,tunic:null}},dragoon:{rider:'archer',ov:{hat:'cap2'}},heroinf:{k:'champ',ov:{hat:'crown',cape:1,wpn:'bigsword',shield:false}},
 scout:{rider:'scout'},knight:{rider:'knight',kn:1},gendarme:{rider:'knight',kn:1,coat:['#2e2a28','#3a3330','#4a3f38']},cataphract:{rider:'knight',kn:1,barding:1},
 jinete:{rider:'scout',ov:{wpn:'javelin',hat:'cap',shield:true}},mameluke:{rider:'scout',camel:1,ov:{hat:'turban',wpn:'sword',shield:false}},mangudai:{rider:'archer',ov:{hat:'cap'}},
 pikeman:{k:'spear',ov:{hat:'cap3',armored:true}},halberd:{k:'spear',ov:{hat:'kettle',armored:true,cape:1}},manatarms:{k:'militia',ov:{armored:true,hat:'cap3'}},longsword:{k:'champ',ov:{wpn:'bigsword',shield:false}},elitearcher:{k:'archer',ov:{hat:'cap3',armored:true}},
 lightcav:{rider:'scout',ov:{hat:'cap3',wpn:'sword',shield:true}},cavalier:{rider:'knight',kn:1,barding:1},paladin:{rider:'knight',kn:1,barding:1,ov:{cape:1}},
 highlander:{k:'champ',ov:{hat:null,armored:false,tunic:'#2f5a3a',wpn:'bigsword',shield:false}},druzhina:{k:'champ',ov:{hat:'cap3',wpn:'axe2',shield:true,tunic:'#8a2a22'}},
 janissary:{k:'xbow',ov:{hat:'turban',tunic:'#3a4f8a',armored:false}},hwarang:{k:'archer',ov:{hat:'cap',tunic:'#9a3a3a'}},gbeto:{k:'militia',ov:{hat:null,armored:false,wpn:'javelin',shield:true,tunic:'#c08a2a'}},shotel:{k:'militia',ov:{hat:null,armored:false,wpn:'katana',shield:true,tunic:'#f0e6d0'}},
 hussar:{rider:'knight',kn:1,ov:{cape:1,wpn:'javelin'}},savaran:{rider:'knight',kn:1,barding:1,ov:{hat:'turban'}},
 herocav:{rider:'knight',kn:1,ov:{hat:'crown',cape:1}},heroarc:{rider:'archer',ov:{hat:'crown',cape:1}}};
function camelHump(g,coat){g.fillStyle=shade(coat,.1);g.beginPath();g.ellipse(-2.2,-16.2,4,2.6,0,Math.PI,0);g.fill();g.strokeStyle='rgba(20,12,6,.5)';g.lineWidth=.5;g.stroke()}
function cart(g,col,an,walk){const s=walk?Math.sin(an):0;horse(g,{an,walk,coat:'#7a5a3a',col:'#6b4a2c',knight:false});
 g.save();g.translate(-12,0);g.fillStyle='#7a5634';g.fillRect(-9,-12,14,5);g.strokeStyle='#4a3020';g.lineWidth=.6;g.strokeRect(-9,-12,14,5);
 g.fillStyle=shade(col,.15);g.beginPath();g.moveTo(-9,-12);g.quadraticCurveTo(-2,-21,5,-12);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.stroke();
 g.fillStyle='#9a6a3a';g.beginPath();g.ellipse(-5,-13.5,1.8,2,0,0,7);g.fill();g.strokeStyle='#4a3020';g.lineWidth=1.6;g.beginPath();g.moveTo(5,-9);g.lineTo(13,-11);g.stroke();
 for(const wx of [-6,2]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-4,3.2,0,7);g.fill();g.strokeStyle='#8a6a40';g.lineWidth=.6;g.beginPath();for(let a=0;a<3;a++){const r=a+s*.3;g.moveTo(wx+Math.cos(r)*3,-4+Math.sin(r)*3);g.lineTo(wx-Math.cos(r)*3,-4-Math.sin(r)*3)}g.stroke()}g.restore()}
function ship(g,type,col,an,u){if(type==='carrack'||type==='shipline'||type==='ironclad'||type==='dreadnought'||type==='biplane'||type==='fighter'||type==='bomber'||type==='transport'||type==='submarine'||type==='jet'||type==='heli'||type==='destroyer'||type==='carrier'){const k=type==='carrack'||type==='biplane'||type==='fighter'||type==='submarine'?1.25:1.45;g.scale(k,k);type='galley'}if(type==='merchant'){ship2(g,'cog',col,an,u);g.fillStyle='#b8823a';g.strokeStyle='#3a2410';g.lineWidth=.6;for(const [x,y,s] of [[3,-14,5],[9,-13,4.4],[-5,-13,4]]){g.fillRect(x,y,s,s);g.strokeRect(x,y,s,s)}g.fillStyle='#e8c050';g.beginPath();g.arc(12,-15,1.8,0,7);g.fill();return}if(type==='cog'||type==='fireship'||type==='demoship')return ship2(g,type,col,an,u);const bob=Math.sin(an*.6)*.6;g.translate(0,bob);const L=type==='galley'?22:14;
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,3.2,0,0,7);g.fill();
 const hull=type==='galley'?'#5a3a22':'#7a5634';const gr=g.createLinearGradient(0,-8,0,2);gr.addColorStop(0,shade(hull,.25));gr.addColorStop(1,shade(hull,-.35));g.fillStyle=gr;
 g.beginPath();g.moveTo(-L,-6);g.quadraticCurveTo(-L+2,1.5,-L*.4,2);g.lineTo(L*.5,2);g.quadraticCurveTo(L+1,1,L+3,-7);g.lineTo(L-1,-6);g.lineTo(-L,-6);g.closePath();g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=.6;g.stroke();
 g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.4;g.beginPath();g.moveTo(-L+1,-3.5);g.lineTo(L,-3.5);g.stroke();
 if(type==='galley'){for(let k=-L+5;k<L-3;k+=3.2){g.strokeStyle='#4a3020';g.lineWidth=.6;const a=Math.sin(an*1.4+k)*1.5;g.beginPath();g.moveTo(k,-3);g.lineTo(k-2+a,3.5);g.stroke()}
  for(let k=-L+4;k<L-2;k+=3.4){g.fillStyle=k%2?col:'#d8c08a';g.beginPath();g.arc(k,-6.4,1.3,0,7);g.fill()}
  g.strokeStyle='#3a2716';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-6);g.lineTo(0,-34);g.moveTo(-11,-30);g.lineTo(11,-30);g.stroke();
  const sg=g.createLinearGradient(-11,0,11,0);sg.addColorStop(0,shade(col,.25));sg.addColorStop(1,shade(col,-.25));g.fillStyle=sg;g.beginPath();g.moveTo(-11,-30);g.quadraticCurveTo(0,-26,11,-30);g.lineTo(10,-13);g.quadraticCurveTo(0,-10,-10,-13);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.5;g.stroke();
  g.strokeStyle='#f0e6cc';g.lineWidth=1.1;g.beginPath();g.moveTo(0,-28);g.lineTo(0,-14);g.moveTo(-5,-21);g.lineTo(5,-21);g.stroke();
  g.fillStyle='#e8c15a';g.beginPath();g.moveTo(L+3,-7);g.quadraticCurveTo(L+5,-11,L+3,-12);g.lineTo(L+1.5,-7);g.fill()}
 else{g.strokeStyle='#3a2716';g.lineWidth=1;g.beginPath();g.moveTo(-2,-6);g.lineTo(-2,-24);g.stroke();g.fillStyle='#efe6cf';g.beginPath();g.moveTo(-1.6,-23);g.lineTo(9,-9);g.lineTo(-1.6,-8);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.4;g.stroke();
  g.fillStyle=col;g.beginPath();g.moveTo(-1.6,-14);g.lineTo(4.6,-14);g.lineTo(3.2,-12);g.lineTo(-1.6,-12);g.fill();
  g.strokeStyle='rgba(220,210,180,.7)';g.lineWidth=.4;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-L+1+k*2,-5);g.lineTo(-L-2+k*2.4,1);g.stroke()}
  if(u&&u.carry>0){g.fillStyle='#8ab4d8';g.beginPath();g.ellipse(6,-7,2.6,1.2,0,0,7);g.fill()}}}
function mangonel(g,col,u){g.strokeStyle='#5a3b20';g.lineWidth=2.2;g.beginPath();g.moveTo(-11,-3);g.lineTo(11,-3);g.moveTo(-9,-3);g.lineTo(-9,-9);g.lineTo(9,-9);g.lineTo(9,-3);g.moveTo(4,-9);g.lineTo(4,-17);g.stroke();
 const a=-.5-((u&&u.cd>0)?Math.min(1,u.cd/5)*1.6:0);g.save();g.translate(-4,-9);g.rotate(a);g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(-16,0);g.stroke();g.fillStyle='#4a3a2a';g.beginPath();g.arc(-17,0,2.6,0,Math.PI);g.fill();g.restore();
 for(const wx of [-8,8]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-1,3,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-1,1.1,0,7);g.fill()}g.fillStyle=col;g.fillRect(-2,-11,4,2)}
function drawUnit(g,type,o,face,an,state,u,noSh){const col=PCOL[o]||'#888',d=U[type];u=u||{};g.save();g.scale(face,1);const swing=state==='atk'?Math.sin((1-(u.swing||0)/.3)*Math.PI):0;const walk=state==='walk';
 if(d.tag==='shp'){ship(g,type,col,an+(u.id||0),u);g.restore();return}
 if(d.tag==='sie'||(type==='trader'||type==='wagon')){if(!noSh){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,0,15,4.5,0,0,7);g.fill()}
  if((type==='trader'||type==='wagon')){cart(g,col,an,walk);g.restore();return}
  if(type==='mangonel'){mangonel(g,col,u);g.restore();return}
  if(type==='bombard'||type==='fieldgun'||type==='artillery'||type==='gatling'||type==='mgun'||type==='howitzer'||type==='tank'||type==='mtank'||type==='aagun'||type==='mbt'||type==='rocket'||type==='armcar'||type==='ifv'){for(const wx of [-7,7]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-3,4.2,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-3,1.5,0,7);g.fill()}g.fillStyle='#5a3b20';g.fillRect(-11,-7,20,3);g.save();g.translate(-2,-9);g.rotate(-.22);g.fillStyle='#2a2a2e';g.fillRect(-7,-3,22,6);g.fillStyle='#3c3c42';g.fillRect(-7,-3,22,1.6);g.fillStyle='#17171a';g.fillRect(13,-3.6,2.4,7.2);g.fillRect(-1,-3.4,1.4,6.8);g.restore();g.fillStyle=col;g.fillRect(-10,-9,4,2);g.restore();return}
  if(type==='stower'){const wl=Math.sin(an*2)*.6;for(const wx of [-8,8]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-3,4,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-3,1.5,0,7);g.fill()}
   g.fillStyle='#6d4b2c';g.beginPath();g.moveTo(-11,-6);g.lineTo(11,-6);g.lineTo(9,-40);g.lineTo(-9,-40);g.fill();g.fillStyle='#8a6a40';for(let y=-38;y<-7;y+=5){g.fillRect(-10+(y+40)*.06,y,20-(y+40)*.12,1.2)}
   g.fillStyle='#9a7a52';g.beginPath();g.moveTo(-9,-38);g.lineTo(-11,-8);g.lineTo(-6,-8);g.lineTo(-5,-38);g.fill();g.strokeStyle='#4a3020';g.lineWidth=.7;g.strokeRect(-9,-40,18,34);
   g.fillStyle='#5a3b20';g.fillRect(-11,-44,22,4);for(let k=-11;k<11;k+=5)g.fillRect(k,-47,3,3);g.fillStyle='#7a5634';g.fillRect(-4,-34,8,14);g.strokeStyle='#4a3020';g.strokeRect(-4,-34,8,14);
   g.strokeStyle='#3a2716';g.lineWidth=1.2;g.beginPath();g.moveTo(0,-47);g.lineTo(0,-56);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(0,-56);g.lineTo(7,-54+wl);g.lineTo(0,-51);g.fill();g.fillStyle=col;g.fillRect(-9,-12,18,2);g.restore();return}
  if(type==='ram'){const lg=Math.sin(an)*2.2;g.strokeStyle='#3a2a1a';g.lineWidth=1.5;for(const lx of [-6,-1,4]){g.beginPath();g.moveTo(lx-1,-5);g.lineTo(lx-1+lg,0);g.moveTo(lx+1,-5);g.lineTo(lx+1-lg,0);g.stroke()}g.fillStyle='#6d4b2c';g.fillRect(-13,-15,26,12);g.strokeStyle='#4a3020';g.lineWidth=.6;for(let k=-13;k<13;k+=3){g.beginPath();g.moveTo(k,-15);g.lineTo(k,-3);g.stroke()}g.fillStyle='#57391f';g.beginPath();g.moveTo(-15,-14);g.lineTo(0,-23);g.lineTo(15,-14);g.fill();
   g.fillStyle='#7a6a50';g.beginPath();g.moveTo(-14,-14.5);g.lineTo(0,-22.5);g.lineTo(0,-19);g.lineTo(-11,-13);g.fill();g.fillStyle=col;g.fillRect(-13,-8,26,2);
   g.fillStyle='#8a8070';g.fillRect(12+Math.max(0,swing)*3,-11.5,6,5);g.fillStyle='#5a5248';g.fillRect(17+Math.max(0,swing)*3,-12,2,6);for(const wx of [-9,0,9]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-2,3.5,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-2,1.4,0,7);g.fill()}}
  else{g.strokeStyle='#5a3b20';g.lineWidth=2.5;g.beginPath();g.moveTo(-12,-2);g.lineTo(12,-2);g.moveTo(-8,-2);g.lineTo(0,-20);g.lineTo(8,-2);g.stroke();const a=-.9+((u.cd||0)>0?Math.min(1,u.cd/4)*1.6:0);g.save();g.translate(0,-20);g.rotate(a);g.lineWidth=2;g.beginPath();g.moveTo(-8,0);g.lineTo(20,0);g.stroke();g.fillStyle='#4a4038';g.fillRect(-12,-2,6,8);g.restore();
   for(const wx of [-10,10]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-1,3,0,7);g.fill()}g.fillStyle=col;g.fillRect(-2,-24,4,3)}
  g.restore();return}
 if(!noSh){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,0,d.tag==='cav'?11:5.5,d.tag==='cav'?3.2:2.2,0,0,7);g.fill()}
 const v=u.vr||0,lk=LOOK[d.look]||LOOK[type]||{k:'vil'};
 if(lk.rider){const coat=lk.camel?'#c9a36a':(lk.coat||(lk.kn?['#d9d4c8','#4a3a2c','#8a8a8a']:['#7a5232','#5a3a22','#9a6a3a']))[v%3];
  horse(g,{an,walk,coat,col:lk.barding?'#9aa0a8':col,knight:!!lk.kn});if(lk.camel)camelHump(g,coat);g.translate(.5,lk.camel?-1.5:0);person(g,{an,state,col,skin:v,kind:lk.rider,swing,mounted:true,ov:lk.ov});g.restore();return}
 person(g,{an,state,col,fem:lk.fem||(type==='villager'&&v%2===1),skin:v%3,kind:lk.k,swing,tool:u.tool||null,carry:u.carry,ct:u.ct,ov:lk.ov});g.restore()}
function drawAnimal(g,type,face,an,mv,carc){g.save();g.scale(face,1);const s=mv?Math.sin(an):0;
 if(carc){g.rotate(0);g.translate(0,-1)}
 const coat=type==='wolf'?'#7a7670':type==='deer'?'#9a6a3a':type==='boar'?'#4a3a30':'#ece6d8',dk=shade(coat,-.35);
 const leg=(x,p,far)=>{if(carc)return;g.strokeStyle=far?dk:shade(coat,-.15);g.lineWidth=type==='sheep'?1.3:1.1;g.lineCap='round';g.beginPath();g.moveTo(x,-5);g.lineTo(x+p*1.4,-.3);g.stroke()};
 if(carc){g.fillStyle=coat;g.beginPath();g.ellipse(0,-2,type==='boar'?6:5.5,2.2,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.5;g.stroke();g.fillStyle='#7a1a1a';g.beginPath();g.ellipse(1.5,-.8,2.4,.9,0,0,7);g.fill();g.restore();return}
 leg(-3,s,true);leg(3,-s,true);
 const gr=g.createLinearGradient(0,-9,0,-3);gr.addColorStop(0,shade(coat,.2));gr.addColorStop(1,dk);g.fillStyle=gr;
 if(type==='sheep'){const wl=g.fillStyle;g.fillStyle=shade('#e8e2d4',-.25);g.beginPath();g.ellipse(.2,-5.6,5.3,3.4,0,0,7);g.fill();const P2=[[-4,-6.2,1.7],[-2.6,-8,1.8],[-.6,-8.8,1.9],[1.5,-8.6,1.8],[3.3,-7.6,1.6],[-3.2,-4.6,1.6],[-1,-4.4,1.7],[1.4,-4.5,1.7],[3.4,-5.2,1.5],[0.4,-6.6,2]];for(const [x,y,r] of P2){g.fillStyle=wl;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(x-r*.35,y-r*.4,r*.45,0,7);g.fill()}g.fillStyle='#3a3430';g.beginPath();g.ellipse(5.4,-7,1.7,1.25,.35,0,7);g.fill();g.fillStyle='#2a2420';g.beginPath();g.ellipse(4.6,-7.9,.9,.45,-.6,0,7);g.fill();g.fillStyle='#111';g.fillRect(5.8,-7.4,.5,.5)}
 else if(type==='wolf'){g.beginPath();g.ellipse(0,-6.5,5.4,2.6,0,0,7);g.fill();g.beginPath();g.moveTo(3.6,-8.4);g.lineTo(7.4,-9.4);g.lineTo(9.6,-7.6);g.lineTo(7,-6.4);g.lineTo(4,-5.6);g.fill();g.fillStyle=shade(coat,-.25);g.beginPath();g.moveTo(6,-9.2);g.lineTo(6.4,-11.6);g.lineTo(7.4,-9.4);g.fill();g.beginPath();g.moveTo(-5,-7.6);g.quadraticCurveTo(-8.6,-7.4,-9.4,-4.2);g.lineTo(-8.2,-4.6);g.quadraticCurveTo(-7.4,-6.6,-4.8,-5.8);g.fill();g.fillStyle='#d8d2c6';g.beginPath();g.ellipse(1,-5,3,1,0,0,7);g.fill()}
 else if(type==='boar'){g.beginPath();g.ellipse(0,-5.5,6,3.2,0,0,7);g.fill();g.beginPath();g.moveTo(4,-8);g.lineTo(8.6,-5.4);g.lineTo(8,-3.6);g.lineTo(4,-3.4);g.fill();g.fillStyle='#f0e8d0';g.beginPath();g.moveTo(7,-4.2);g.lineTo(8.4,-6);g.lineTo(7.6,-4);g.fill();g.strokeStyle='#2a201a';g.lineWidth=.8;g.beginPath();g.moveTo(-5,-8);g.lineTo(3,-8.6);g.stroke()}
 else{g.beginPath();g.ellipse(0,-7,5,2.6,0,0,7);g.fill();g.beginPath();g.moveTo(3,-8.4);g.lineTo(5.4,-12.4);g.lineTo(6.6,-12);g.lineTo(5,-7.4);g.fill();g.beginPath();g.ellipse(6.6,-12.6,2,1.2,.4,0,7);g.fill();g.fillStyle='#f4ece0';g.beginPath();g.ellipse(-4.4,-7.2,1,1.2,0,0,7);g.fill();
  g.strokeStyle='#6a4a2a';g.lineWidth=.6;g.beginPath();g.moveTo(6,-13.4);g.lineTo(5,-16);g.lineTo(3.8,-17);g.moveTo(5,-16);g.lineTo(6.2,-17.2);g.moveTo(6.8,-13.4);g.lineTo(7.8,-16);g.stroke()}
 g.fillStyle='#111';g.beginPath();g.arc(type==='wolf'?7.4:type==='deer'?7:type==='boar'?6.4:5.6,type==='wolf'?-8.4:type==='deer'?-12.8:type==='boar'?-6.4:-7.3,.4,0,7);g.fill();
 leg(-2,-s,false);leg(4,s,false);g.restore()}
const US=1.6,uC=new Map();
function toolOf(u){const t=u.task;if(!t||!canBuild(u))return null;return t.k==='build'?'ham':t.rt==='wood'?'axe':t.rt==='gold'||t.rt==='stone'||t.rt==='iron'?'pick':t.k==='field'||t.rt==='food'||t.k==='hunt'?'hoe':null}
function unitSprite(u,st){const TAU=Math.PI*2;const d=ud(u);const fr=st==='walk'||st==='work'||d.tag==='shp'?Math.floor(((u.an%TAU)+TAU)%TAU/TAU*8)%8:0;const sw=st==='atk'?Math.round(clamp(u.swing/.3,0,1)*4):0;
 const tool=ud(u).tag==='vil'?toolOf(u):null,ct=u.carry>0&&(d.tag==='vil'||d.tag==='shp')?u.ct:'',cd=d.tag==='sie'?Math.round(Math.min(1,Math.max(0,u.cd)/5)*4):0;
 const vr=d.tag==='vil'?u.id%6:u.id%3;const hi=cam.z>=HI_Z;const key=u.type+u.o+u.face+st+fr+sw+tool+ct+cd+'v'+vr+(hi?'H':'');let c=uC.get(key);if(c){uC.delete(key);uC.set(key,c);u._sp=c;return c}if(u._sp&&sprNew>=SPR_MAX)return u._sp;sprNew++;if(uC.size>(hi?180:420)){let n=0;for(const k of uC.keys()){uC.delete(k);if(++n>=60)break}}
 const big=d.tag==='shp';const sc=hi?4:2,W0=big?120:84,H0=big?100:88,ox=W0/2,oy=big?66:74;c=document.createElement('canvas');c.width=W0*sc;c.height=H0*sc;const g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(ox,oy);g.scale(US,US);
 drawUnit(g,u.type,u.o,u.face,fr/8*TAU,st,{swing:sw/4*.3,carry:ct?1:0,ct,tool,cd:cd*1.25,vr,id:0},true);defineEdges(c,1,'#22160c');if(SETS.gfx>0)grainPass(lightPass(c,{k:sc+1,rim:.2,sh:.14,top:.05,bot:.15,sat:1.06}),{fine:.05,med:.05,grime:.06,sc});c.ox=ox;c.oy=oy;c.w=W0;c.h=H0;uC.set(key,c);u._sp=c;return c}
const aC=new Map();
function animalSprite(a){const TAU=Math.PI*2;const fr=a.mv?Math.floor(((a.an%TAU)+TAU)%TAU/TAU*8)%8:0;const key=a.type+a.face+fr+(a.carc?1:0);let c=aC.get(key);if(c){a._sp=c;return c}if(a._sp&&sprNew>=SPR_MAX)return a._sp;sprNew++;
 if(a.type==='bandit'){const sc=2,W0=84,H0=88,ox=42,oy=74;c=document.createElement('canvas');c.width=W0*sc;c.height=H0*sc;const g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(ox,oy);g.scale(US,US);drawUnit(g,(a.id%3)?'militia':'woad',9,a.face,fr/8*TAU,a.mv?'walk':'idle',{swing:0,vr:a.id%3,id:0},true);defineEdges(c,1,'#22160c');if(SETS.gfx>0)lightPass(c,{k:3,rim:.2,sh:.14,top:.05,bot:.15,sat:1.1});c.ox=ox;c.oy=oy;c.w=W0;c.h=H0;aC.set(key,c);a._sp=c;return c}
 const sc=2,W0=44,H0=40,ox=22,oy=30;c=document.createElement('canvas');c.width=W0*sc;c.height=H0*sc;const g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(ox,oy);g.scale(US,US);drawAnimal(g,a.type,a.face,fr/8*TAU,a.mv,a.carc);defineEdges(c,1,'#22160c');if(SETS.gfx>0)lightPass(c,{k:3,rim:.18,sh:.14,top:.04,bot:.14,sat:1.08});c.ox=ox;c.oy=oy;c.w=W0;c.h=H0;aC.set(key,c);a._sp=c;return c}

function hullShape(g,L,top,bot,hull){const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,shade(hull,.25));gr.addColorStop(1,shade(hull,-.35));g.fillStyle=gr;
 g.beginPath();g.moveTo(-L,top);g.quadraticCurveTo(-L+2,bot,-L*.4,bot+.5);g.lineTo(L*.5,bot+.5);g.quadraticCurveTo(L+1,bot-1,L+3,top-1);g.lineTo(L-1,top);g.closePath();g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=.6;g.stroke()}
function ship2(g,type,col,an,u){const bob=Math.sin(an*.6)*.6;g.translate(0,bob);
 if(type==='cog'){const L=18;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,3.6,0,0,7);g.fill();hullShape(g,L,-9,2,'#6a4a2c');
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.5;for(const y of [-6,-3]){g.beginPath();g.moveTo(-L+1,y);g.lineTo(L,y);g.stroke()}
  g.fillStyle='#7a5634';g.fillRect(-L+1,-15,9,6);g.strokeStyle='#2a1a0e';g.strokeRect(-L+1,-15,9,6);g.fillStyle='#d8c08a';for(let k=0;k<3;k++)g.fillRect(-L+2+k*3,-16.5,1.6,1.6);
  g.strokeStyle='#3a2716';g.lineWidth=1.4;g.beginPath();g.moveTo(2,-9);g.lineTo(2,-40);g.moveTo(-10,-36);g.lineTo(14,-36);g.stroke();
  const sw=Math.sin(an*.3)*1.2;g.fillStyle='#efe6cf';g.beginPath();g.moveTo(-10,-36);g.lineTo(14,-36);g.quadraticCurveTo(16+sw,-24,13,-14);g.lineTo(-9,-14);g.quadraticCurveTo(-7+sw,-24,-10,-36);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.5;g.stroke();
  g.fillStyle=col;g.fillRect(-9.5,-28,23,5);return}
 if(type==='fireship'){const L=15;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,3,0,0,7);g.fill();hullShape(g,L,-6,2,'#4a2e1a');
  g.strokeStyle='#3a2716';g.lineWidth=1.1;g.beginPath();g.moveTo(-1,-6);g.lineTo(-1,-28);g.stroke();g.fillStyle='#b8402a';g.beginPath();g.moveTo(-.6,-27);g.lineTo(11,-12);g.lineTo(-.6,-9);g.closePath();g.fill();g.fillStyle=col;g.fillRect(-.6,-20,6,2.4);
  g.fillStyle='#4a4a50';g.beginPath();g.moveTo(L-2,-8);g.lineTo(L+5,-10);g.lineTo(L+5,-8.5);g.lineTo(L-2,-6.5);g.fill();const f=(Math.sin(an*7)+1)/2;
  for(let k=0;k<3;k++){g.fillStyle=['#ffd24a','#ff8a2a','#e0401a'][k];g.globalAlpha=.85;g.beginPath();g.ellipse(L+6+k*1.6,-9.5-k*.3,2.6-k*.6+f*.8,1.6-k*.3,0,0,7);g.fill()}g.globalAlpha=1;return}
 const L=12;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,2.8,0,0,7);g.fill();hullShape(g,L,-5,2,'#5a3a22');
 for(const [x,y] of [[-6,-8],[-1,-8],[4,-8],[-3.5,-11],[1.5,-11]]){g.fillStyle='#7a4a24';g.beginPath();g.ellipse(x,y,2.4,2.8,0,0,7);g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=.5;g.stroke();g.strokeStyle='#3a3a40';g.beginPath();g.moveTo(x-2.3,y-1);g.lineTo(x+2.3,y-1);g.moveTo(x-2.3,y+1);g.lineTo(x+2.3,y+1);g.stroke()}
 g.strokeStyle='#3a2716';g.lineWidth=1;g.beginPath();g.moveTo(-8,-5);g.lineTo(-8,-22);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(-7.6,-21);g.lineTo(-1,-17);g.lineTo(-7.6,-14);g.fill();
 const sp=(Math.sin(an*9)+1)/2;g.fillStyle='#ffd24a';g.beginPath();g.arc(-3.5+sp,-14.5,1.2,0,7);g.fill()}
/* ---------- rendering ---------- */
function drawFarmAt(g,x,y,w,h,frac,o,icon){g.fillStyle='#6b4a2a';g.fillRect(x,y,w,h);g.fillStyle='#5a3c20';g.fillRect(x+1,y+1,w-2,h-2);const rows=Math.max(4,Math.round(h/6));
 const gc=frac>.5?'#7fae3e':frac>.2?'#b9b046':'#c8a050';for(let r=0;r<rows;r++){const yy=y+3+r*(h-6)/rows;g.fillStyle='#7a5530';g.fillRect(x+2,yy+2,w-4,1.4);if(frac>0){g.fillStyle=gc;for(let xx=x+3;xx<x+w-3;xx+=3.2){g.fillRect(xx,yy-1+Math.sin(xx)*0.5,1.8,2.6*Math.min(1,frac+.3))}}}
 g.strokeStyle='#3a2410';g.lineWidth=1.5;g.strokeRect(x+.5,y+.5,w-1,h-1)}
function footprint(g,x,y,w,h){const a=PJ(x,y,0),b=PJ(x+w,y,0),c=PJ(x+w,y+h,0),d=PJ(x,y+h,0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath()}
const farmC=new Map();
function farmSprite(w,h,q,built,stage){const k=w+'x'+h+q+built+'s'+(stage||0);let c=farmC.get(k);if(c)return c;const pad=6,sc=2.5;c=document.createElement('canvas');c.width=((w+h)*HW+pad*2)*sc;c.height=((w+h)*HH+pad*2+8)*sc;
 const g=c.getContext('2d');g.scale(sc,sc);c.ox=h*HW+pad;c.oy=pad+8;c.w=c.width/sc;c.h=c.height/sc;g.translate(c.ox,c.oy);
 footprint(g,.04,.04,w-.08,h-.08);g.fillStyle=built?'#6e4b2a':'#8a6a44';g.fill();g.strokeStyle='#3e2814';g.lineWidth=1.2;g.stroke();
 footprint(g,.14,.14,w-.28,h-.28);g.fillStyle=built?'#5e3f22':'#7a5c3a';g.fill();
 // painted crops: ploughed soil while it is laid out, then green shoots and ripe wheat in turn
 const fim=typeof ptexImg==='function'?ptexImg('t_field'+(built?(stage||1):0)):null;
 if(fim){ptexFill(g,fim,PJ(0,0,0),PJ(w,0,0),PJ(0,h,0),w*.35,h*.35);if(!built){g.fillStyle='rgba(150,120,80,.3)';g.fill()}else if((stage||1)===1){g.save();g.globalCompositeOperation='screen';g.fillStyle='rgba(70,90,30,.55)';g.fill();g.restore()}footprint(g,.14,.14,w-.28,h-.28);g.strokeStyle='rgba(40,26,12,.55)';g.lineWidth=1;g.stroke()}
 else{const R=9;for(let r=0;r<R;r++){const t=.2+(h-.4)*(r+.5)/R;const a=PJ(.18,t,0),b=PJ(w-.18,t,0);g.strokeStyle='#4a2f17';g.lineWidth=1.3;g.beginPath();g.moveTo(a[0],a[1]+1);g.lineTo(b[0],b[1]+1);g.stroke();g.strokeStyle='#86603a';g.lineWidth=.7;g.beginPath();g.moveTo(a[0],a[1]-.4);g.lineTo(b[0],b[1]-.4);g.stroke();
  if(built&&q>0){const cols=['#c8a050','#b9b046','#9fb544','#86ad3c','#7aa83a'];for(let s=.24;s<w-.22;s+=.13){const p=PJ(s,t,0);const hgt=2+q*1.1;g.strokeStyle=cols[Math.min(4,q-1)];g.lineWidth=1.3;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]-.6,p[1]-hgt);g.moveTo(p[0],p[1]);g.lineTo(p[0]+1.2,p[1]-hgt*.8);g.stroke();if(q<=2){g.fillStyle='#e0c060';g.fillRect(p[0]-.8,p[1]-hgt-1.2,1.6,1.6)}}}}
 }farmC.set(k,c);return c}
// Construction: a timber outline of the building, then scaffolding that climbs as the walls rise.
function bldSil(c){if(c._sil)return c._sil;const q=document.createElement('canvas');q.width=c.width;q.height=c.height;const g=q.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#6b4a2a';g.fillRect(0,0,q.width,q.height);
 g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<q.height;y+=Math.max(6,q.height/22))g.fillRect(0,y,q.width,Math.max(2,q.height/60));q.sc=c.sc;c._sil=q;return q}
function scaffold(g,b,cy){const base=[[b.x+.05,b.y+.05],[b.x+b.w-.05,b.y+.05],[b.x+b.w-.05,b.y+b.h-.05],[b.x+.05,b.y+b.h-.05]].map(([a,c])=>PJ(a,c,0));const top=Math.min(...base.map(p=>p[1]))-Math.max(18,(b.w+b.h)*7),lim=Math.max(cy-6,top);
 g.lineCap='round';const pole=(p,h)=>{g.strokeStyle='#4e351e';g.lineWidth=2.2;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],h);g.stroke();g.strokeStyle='#9a7448';g.lineWidth=.9;g.beginPath();g.moveTo(p[0]-.5,p[1]);g.lineTo(p[0]-.5,h);g.stroke()};
 pole(base[0],Math.max(lim,base[0][1]-90));const front=[base[3],base[2],base[1]];
 for(const p of front)pole(p,Math.max(lim,p[1]-90));
 for(let k=1;k<6;k++){const off=k*11;for(const [a,c] of [[front[0],front[1]],[front[1],front[2]]]){const ya=a[1]-off,yc=c[1]-off;if(Math.min(ya,yc)<lim)continue;
  g.strokeStyle='#5a3d22';g.lineWidth=1.6;g.beginPath();g.moveTo(a[0],ya);g.lineTo(c[0],yc);g.stroke();g.strokeStyle='#b08a58';g.lineWidth=2.6;g.globalAlpha=.9;g.beginPath();g.moveTo(a[0]+(c[0]-a[0])*.1,ya+(yc-ya)*.1+1.5);g.lineTo(a[0]+(c[0]-a[0])*.9,ya+(yc-ya)*.9+1.5);g.stroke();g.globalAlpha=1;
  if(k%2){g.strokeStyle='#6a4a2a';g.lineWidth=1;g.beginPath();g.moveTo(a[0],ya);g.lineTo(c[0],yc+11);g.stroke()}}}
 g.lineCap='butt'}
function drawBld(g,b){const c=B[b.type].gate?gateSprite(b):B[b.type].wall?bSprite(b.type,P[b.o].style,b.o,bTier(b.o),wallMask(b)):(lifted(b)&&padSprite(b))||bSprite(b.type,P[b.o].style,b.o,bTier(b.o));const p=PJ(b.x,b.y,0);const X=p[0]-c.ox,Y=p[1]-c.oy,w=c.width/c.sc,h=c.height/c.sc;
 if(b.built<1){footprint(g,b.x,b.y,b.w,b.h);g.fillStyle='rgba(95,68,38,.55)';g.fill();g.setLineDash([4,3]);g.strokeStyle='#d6b47a';g.lineWidth=1.2;g.stroke();g.setLineDash([]);
  const bot=PJ(b.x+b.w,b.y+b.h,0)[1]+6,cy=bot-(bot-Y)*(.1+.9*b.built);
  const sil=bldSil(c);g.save();g.beginPath();g.rect(X,Y-2,w,Math.max(0,cy-Y+2));g.clip();g.globalAlpha=.1+.22*Math.min(1,b.built*2.5);g.drawImage(sil,X,Y,w,h);g.restore();
  if(b.built>0){g.save();g.beginPath();g.rect(X,cy,w,h);g.clip();g.drawImage(c,X,Y,w,h);g.restore()}
  scaffold(g,b,cy);return}
 if(B[b.type].gate){gateDraw(g,b,c,X,Y,w,h);gateDamageFx(g,b)}else g.drawImage(g===ctx&&typeof mipOf==='function'?mipOf(c,h*cam.z*DPR):c,X,Y,w,h);
 if(b.type==='corral'&&b.built>=1){if(!b._sh)b._sh=[[.55,.8,0],[1.35,.6,1],[1.1,1.35,0]].map(([x,y,f])=>({type:'sheep',face:f,mv:0,an:0,x,y}));const n=Math.min(3,1+(b.slots?b.slots.length:0));const t=performance.now()/1000;for(let k=0;k<n;k++){const sh=b._sh[k];if((t*.25+k*.37+b.id*.1)%1<.02)sh.face^=1;const sp=animalSprite(sh),q=PJ(b.x+sh.x,b.y+sh.y,0);g.drawImage(sp,q[0]-sp.ox,q[1]-sp.oy,sp.w,sp.h)}}
 if(B[b.type].wall&&b.gar.length&&(b.o===0||vis[b.y*W+b.x])){const gu=ents.get(b.gar[0]);if(gu){const sp=unitSprite(gu,'idle'),q=PJ(b.x+.5,b.y+.5,(ZMX[b.type]||56)*.82);g.drawImage(sp,q[0]-sp.ox*.8,q[1]-sp.oy*.8,sp.w*.8,sp.h*.8)}}
 const f=b.hp/bMaxHp(b);if(f<.6&&!B[b.type].wall){const n=f<.3?3:1,cc=PJ(b.x+b.w/2,b.y+b.h/2,(ZMX[b.type]||100)*.35);for(let k=0;k<n;k++){const t=(performance.now()/1000+k*.7+b.id)%2;g.fillStyle=`rgba(60,55,50,${.5*(1-t/2)})`;g.beginPath();g.arc(cc[0]+(k-1)*12,cc[1]-t*20,5+t*7,0,7);g.fill()}
  g.fillStyle='rgba(255,140,40,.85)';g.beginPath();g.arc(cc[0],cc[1]+6+Math.sin(performance.now()/90),3.5,0,7);g.fill()}}
let lastTapT=0,lastTapId=0;
// the block of map tiles that can be on screen (x, y, width, height, with a margin): the ground, fog, ice and flood
// layers draw only this part instead of the whole map every frame
function viewTiles(){const c=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];let x0=W,y0=H,x1=0,y1=0;for(const q of c){if(q.x<x0)x0=q.x;if(q.x>x1)x1=q.x;if(q.y<y0)y0=q.y;if(q.y>y1)y1=q.y}
 x0=Math.max(0,Math.floor(x0)-3);y0=Math.max(0,Math.floor(y0)-3);x1=Math.min(W,Math.ceil(x1)+3);y1=Math.min(H,Math.ceil(y1)+3);return [x0,y0,Math.max(1,x1-x0),Math.max(1,y1-y0)]}
function render(){const z=cam.z;TT=performance.now()/1000;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#0c0905';ctx.fillRect(0,0,VW,VH);if(!S)return;const sh=shk();
 ctx.setTransform(DPR*z,0,0,DPR*z,(-cam.x*z+sh[0])*DPR,(-cam.y*z+sh[1])*DPR);ctx.imageSmoothingEnabled=true;
 const S2=groundCv.width/W,VT=viewTiles();ctx.save();ctx.transform(HW/S2,HH/S2,-HW/S2,HH/S2,0,0);ctx.drawImage(groundCv,VT[0]*S2,VT[1]*S2,VT[2]*S2,VT[3]*S2,VT[0]*S2,VT[1]*S2,VT[2]*S2,VT[3]*S2);ctx.restore();GROUNDDETAIL();SEASONTINT();WATERFX();ICE();WXFX();
 const cs=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];
 const x0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.x)))-2),x1=Math.min(W-1,Math.ceil(Math.max(...cs.map(c=>c.x)))+5),y0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.y)))-2),y1=Math.min(H-1,Math.ceil(Math.max(...cs.map(c=>c.y)))+5);
 const vr=cam.x+VW/z,vb=cam.y+VH/z;const cull=(px,py,up)=>px>cam.x-130&&px<vr+130&&py>cam.y-30&&py-up<vb+30;const showAll=!running;
 for(const r of rubble){const c=PJ(r.x+r.w/2,r.y+r.h/2,0);if(!cull(c[0],c[1],0))continue;drawRubble(r)}AFTERMATH(cull);
 stripDraw(cull,showAll);V120GROUND(cull,showAll);
 for(const b of blds){if(!B[b.type].flat||B[b.type].canal)continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);if(!cull(c[0],c[1],0))continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;
  if(B[b.type].road){const sp=b.type==='rail'?railSprite(roadMask(b)):roadSprite(roadMask(b),eraOf(b.o));const p=PJ(b.x,b.y,0);ctx.globalAlpha=b.built<1?.25+.6*b.built:1;if(b.br)bridgeDraw(ctx,b,p);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h);ctx.globalAlpha=1;continue}
  if(B[b.type].mine){const found=b.rev&&b.rev[0]>S.t&&b.o!==0;if(!showAll&&b.o!==0&&!(typeof isEnemy==='function'&&!isEnemy(0,b.o))&&!found)continue;const m=PJ(b.x+.5,b.y+.5,0);ctx.globalAlpha=b.built<1?.4:.9;for(const [dx,dy] of [[-9,0],[7,-3],[0,5]]){ctx.fillStyle='#3a3a34';ctx.beginPath();ctx.ellipse(m[0]+dx,m[1]+dy,4.2,2.3,0,0,7);ctx.fill();ctx.fillStyle='#6a6a5e';ctx.beginPath();ctx.ellipse(m[0]+dx,m[1]+dy-.6,1.5,.8,0,0,7);ctx.fill()}ctx.strokeStyle=found?'rgba(255,70,50,.95)':'rgba(240,200,60,.8)';ctx.lineWidth=found?1.6:1;ctx.setLineDash([3,3]);ctx.beginPath();ctx.ellipse(m[0],m[1]+1,17,8.5,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;continue}
  const q=b.built<1?0:4;const sp=farmSprite(b.w,b.h,q,b.built>=1,1+((Math.floor(S.t/90)+b.id)%2));const p=PJ(b.x,b.y,0);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}
 DETAIL(x0,x1,y0,y1,cull,showAll);HILL(cull);RELICS(cull);

 const selSet=new Set(sel);
 for(const id of sel){const e=ents.get(id);if(!e)continue;ctx.strokeStyle=e.o===0?'#f4f0d8':'#ff7a6a';ctx.lineWidth=1.6;
  if(e.k==='u'){if(e.gar)continue;const p=PJ(e.x,e.y,0);const r=e.r*1.25*(typeof BIGSHIP!=='undefined'&&BIGSHIP[e.type]?1.9:1);ctx.beginPath();ctx.ellipse(p[0],p[1],r*HW*1.25,r*HH*1.25,0,0,7);ctx.stroke()}else{footprint(ctx,e.x-.05,e.y-.05,e.w+.1,e.h+.1);ctx.stroke()}}
 const L=[];
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]===4&&(showAll||explored[i])){const p=PJ(x+.5,y+.5,0);if(cull(p[0],p[1],90))L.push([x+y+1,4,i,p]);continue}if(!resT[i]||!(showAll||explored[i]))continue;const p=PJ(x+.5,y+.5,0);if(cull(p[0],p[1],90))L.push([x+y+1,0,i,p])}
 for(const b of blds){if(B[b.type].flat)continue;if(!showAll&&b.o!==0&&!explored[(b.y+(b.h>>1))*W+b.x+(b.w>>1)])continue;const c=PJ(b.x+b.w/2,b.y+b.h,0);if(!cull(c[0],c[1],(ZMX[b.type]||100)+40))continue;L.push([b.x+b.y+(b.w+b.h)/2,1,b])}
 for(const u of units){if(u.gar)continue;if(!showAll&&u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0);if(!cull(p[0],p[1],u.air?190:70))continue;/* aircraft are drawn last, over trees and roofs */L.push([u.x+u.y+(u.air&&!u.gnd?1e5:0),2,u,p])}
 for(const a of animals){if(!showAll&&!vis[(a.y|0)*W+(a.x|0)]&&!(a.carc&&explored[(a.y|0)*W+(a.x|0)]))continue;const p=PJ(a.x,a.y,0);if(!cull(p[0],p[1],40))continue;L.push([a.x+a.y-.01,3,a,p])}
 if(S.sites)for(const s of S.sites){if(!showAll&&!explored[(s.y+2)*W+s.x+2])continue;const c=PJ(s.x+2,s.y+4,0);if(!cull(c[0],c[1],140))continue;L.push([s.x+s.y+4,5,s])}
 for(const f of FOLK){const i=(f.y|0)*W+(f.x|0);if(f.o!==0&&f.o!=null&&!vis[i])continue;if(f.kind==='walk'&&!vis[i])continue;const c=PJ(f.x,f.y,0);if(!cull(c[0],c[1],30))continue;L.push([f.x+f.y,6,f])}
 L.sort((a,b)=>a[0]-b[0]);
 for(const it of L){if(it[1]===0){const i=it[2],x=i%W,y=(i/W)|0,t=resT[i],p=it[3];const h=(x*73856093^y*19349663)>>>0;
   if(t===1){const kk=treeV[treeK[i]]?treeK[i]:h%6,tf=treeF[kk];const sp=tf&&SETS.gfx>0?tf[Math.round((Math.sin(TT*1.6+(h%97)*.29+x*.17)+1)*1.5)]:treeV[kk];const s=(.88+((h>>4)%5)*.06)*1.45;const ox=((h>>8)%9)-4,oy=((h>>11)%5)-2;ctx.drawImage(sp,p[0]-24*s+ox,p[1]-51*s+oy,44*s,56*s)}
   else{const sp=resV[t][h%3];const f=(t===5?1:.7+.3*Math.min(1,resA[i]/RAMT[t]))*1.55;ctx.drawImage(sp,p[0]-17*f,p[1]-25*f+4,34*f,30*f)}}
  else if(it[1]===4){const i=it[2],x=i%W,y=(i/W)|0,p=it[3];const h=(x*73856093^y*19349663)>>>0;const sp=cliffM&&cliffM[i]?cliffSprite(h%3):rockSprite(h%4);const s=cliffM&&cliffM[i]?1:1.15+((h>>5)%5)*.08;ctx.drawImage(sp,p[0]-sp.w*s/2,p[1]-sp.h*s+16,sp.w*s,sp.h*s)}
  else if(it[1]===1){drawBld(ctx,it[2]);if(it[2].lvl||it[2].upgT)upgFx(ctx,it[2]);if(it[2].revolt)revoltFx(ctx,it[2])}
  else if(it[1]===5)drawSite(ctx,it[2]);
  else if(it[1]===6)drawFolk(ctx,it[2]);
  else if(it[1]===3){const a=it[2],p=it[3];if(!a.carc)ctx.drawImage(SHD(),p[0]-10,p[1]-4,20,8);if(!artAnimal(ctx,a,p)){const sp=animalSprite(a);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}}
  else{const u=it[2],p=it[3];if(camoOn(u)&&isEnemy(0,u.o)&&!S.spectate)continue;const st=u.mv?'walk':u.work?'work':u.swing>0?'atk':'idle';const tg=U[u.type].tag;if(tg!=='shp'){const rx=(tg==='sie'?16:tg==='cav'?11.5:7.5)*US,ry=(tg==='sie'?5:tg==='cav'?4:3.3)*US;if(tg==='sie'&&U[u.type].ph>=7){ctx.save();ctx.globalAlpha=.38;ctx.fillStyle=PCOL[u.o]||'#888';ctx.beginPath();ctx.ellipse(p[0],p[1],rx*1.25,ry*1.7,0,0,7);ctx.fill();ctx.restore()}ctx.drawImage(SHD(),p[0]-rx+1.2,p[1]-ry+.4,rx*2,ry*2)}
   const cm=camoOn(u);if(cm&&isEnemy(0,u.o)&&!S.spectate)continue;if(cm)ctx.globalAlpha=.55;climbFx(ctx,u,p);if(u.ab)abilFx(ctx,u,p);const fk=fireKick(u);if(fk){p[0]-=Math.cos(u.fA)*fk;p[1]-=Math.sin(u.fA)*fk*.5}if(U[u.type].rail)drawTrain(ctx,u);else if(!artUnit(ctx,u,st,p)){const sp=unitSprite(u,st);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}if(cm)ctx.globalAlpha=1;fireFx(ctx,u,p);if(u.flagB||u.drumB)drawBanner(ctx,u,p);if(u.dockW)bridgeFx(ctx,u,p);if(cam.z>=HI_Z)closeUpFx(ctx,u,p);if(u.hungry>=3)supplyFx(ctx,u,p);blessFx(ctx,u,p)}}
 MSLDRAW();V120DRAW(cull);SMOKEFX(cull);FIREFX(cull);ARMSFX();STUCKDRAW(cull);PFXDRAW(running&&!paused?Math.min(.05,(S.speed||1)/60):0);
 for(const pr of projs){const f=Math.min(1,pr.t/pr.dur);const x=pr.x0+(pr.tx-pr.x0)*f,y=pr.y0+(pr.ty-pr.y0)*f;const arc=pr.kind==='rock'?70:pr.kind==='shot'?0:pr.kind==='ball'?10:14+Math.min(30,Math.hypot(pr.tx-pr.x0,pr.ty-pr.y0)*4);const zz=16+Math.sin(f*Math.PI)*arc;const p=PJ(x,y,zz);
  if(pr.kind==='rock'){ctx.fillStyle='#4a4038';ctx.beginPath();ctx.arc(p[0],p[1],4.5,0,7);ctx.fill();ctx.strokeStyle='#1a140e';ctx.lineWidth=1;ctx.stroke()}
  else if(pr.kind==='ball'&&pr.shell){/* a modern shell: a short bright streak along its flight, not a round cannonball */const q=PJ(pr.x0+(pr.tx-pr.x0)*Math.max(0,f-.07),pr.y0+(pr.ty-pr.y0)*Math.max(0,f-.07),zz);ctx.lineCap='round';ctx.strokeStyle='rgba(255,214,130,.55)';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.strokeStyle='#fff3cf';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo((q[0]+p[0])/2,(q[1]+p[1])/2);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.lineCap='butt'}
  else if(pr.kind==='ball'){ctx.fillStyle='#1c1a18';ctx.beginPath();ctx.arc(p[0],p[1],3.2,0,7);ctx.fill()}
  else if(pr.kind==='shot'){const q=PJ(pr.x0+(pr.tx-pr.x0)*Math.max(0,f-.12),pr.y0+(pr.ty-pr.y0)*Math.max(0,f-.12),16);ctx.strokeStyle='rgba(255,236,170,.8)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(p[0],p[1]);ctx.stroke()}
  else{const f2=Math.min(1,f+.05);const q=PJ(pr.x0+(pr.tx-pr.x0)*f2,pr.y0+(pr.ty-pr.y0)*f2,16+Math.sin(f2*Math.PI)*arc);const a=Math.atan2(q[1]-p[1],q[0]-p[0]);ctx.strokeStyle='#4a3018';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-Math.cos(a)*10,p[1]-Math.sin(a)*10);ctx.stroke();ctx.strokeStyle='#e8e0cc';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p[0]-Math.cos(a)*8,p[1]-Math.sin(a)*8);ctx.lineTo(p[0]-Math.cos(a)*10.5,p[1]-Math.sin(a)*10.5);ctx.stroke();ctx.fillStyle='#b8b8c0';ctx.fillRect(p[0]-.8,p[1]-.8,1.6,1.6);if(f>=.97&&!pr._st&&Math.random()<.55){pr._st=1;const e=PJ(pr.tx+(Math.random()-.5)*.5,pr.ty+(Math.random()-.5)*.5,0);stickArrow(e[0],e[1],a)}}}
 for(const f of fx){const k=f.t/f.life,p=PJ(f.x,f.y,0);
  if(f.k==='ring'){ctx.strokeStyle=f.c;ctx.globalAlpha=1-k;ctx.lineWidth=2;const r=(1-k)*14+6;ctx.beginPath();ctx.ellipse(p[0],p[1],r,r*.5,0,0,7);ctx.stroke();ctx.globalAlpha=1}
  else if(f.k==='chute'){const a=1-f.t/f.life,py=p[1]-10-a*70;ctx.save();ctx.globalAlpha=Math.min(1,a*3+.15);ctx.strokeStyle='rgba(60,60,60,.7)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(p[0]-8,py);ctx.lineTo(p[0],py+13);ctx.lineTo(p[0]+8,py);ctx.stroke();ctx.fillStyle='#f1eee4';ctx.beginPath();ctx.ellipse(p[0],py,9,6,0,Math.PI,0);ctx.fill();ctx.fillStyle='rgba(120,130,110,.55)';ctx.beginPath();ctx.ellipse(p[0],py,9,6,0,Math.PI*1.33,Math.PI*1.66);ctx.fill();ctx.restore()}else if(f.k==='boom'){const s=f.s||1,py=p[1]-(f.air?26:0)-4,px=p[0];ctx.save();
   // soft smoke first (under the fire), rising and fading
   if(k>.12){const sa=.38*(1-k)*Math.min(1,(k-.12)/.15);for(let q=0;q<3;q++){const a=q*2.1+f.x*7,rr=(7+k*14)*s,sx=px+Math.cos(a)*rr*.6,sy=py-k*20*s+Math.sin(a)*rr*.25;const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,rr);sg.addColorStop(0,'rgba(40,36,32,'+sa+')');sg.addColorStop(1,'rgba(40,36,32,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,rr,0,7);ctx.fill()}}
   // fireball: bright core, additive so it glows without hiding what is under it
   if(k<.7){const r=(8+Math.sqrt(k)*22)*s,fa=Math.pow(1-k/.7,1.4);ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(255,250,215,'+fa+')');gr.addColorStop(.3,'rgba(255,190,70,'+fa*.9+')');gr.addColorStop(.65,'rgba(235,95,20,'+fa*.55+')');gr.addColorStop(1,'rgba(160,30,0,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill();
    if(k<.35){ctx.strokeStyle='rgba(255,225,140,'+(1-k/.35)+')';ctx.lineWidth=1.3;ctx.beginPath();for(let q=0;q<7;q++){const a=q*.9+f.y*5,r0=(6+k*30)*s,r1=(10+k*52)*s;ctx.moveTo(px+Math.cos(a)*r0,py+Math.sin(a)*r0*.6);ctx.lineTo(px+Math.cos(a)*r1,py+Math.sin(a)*r1*.6)}ctx.stroke()}}
   ctx.restore()}
  else if(f.k==='die'){ctx.globalAlpha=(1-k)*.85;ctx.fillStyle='#7a1515';ctx.beginPath();ctx.ellipse(p[0]+2,p[1],9,4,0,0,7);ctx.fill();ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(p[0]-2,p[1]-2,7,3,0,0,7);ctx.fill();ctx.globalAlpha=1}
  else if(f.k==='smoke'){if(k<.12){ctx.fillStyle=`rgba(255,214,120,${1-k*8})`;ctx.beginPath();ctx.arc(p[0],p[1]-12,5*f.s+3,0,7);ctx.fill()}ctx.fillStyle=`rgba(226,222,212,${.55*(1-k)})`;for(let j=0;j<5;j++){ctx.beginPath();ctx.arc(p[0]+Math.cos(j*2.1)*k*f.s*16+k*6,p[1]-12+Math.sin(j*1.3)*k*f.s*7-k*22*f.s,(5+k*13)*f.s+2,0,7);ctx.fill()}}
  else if(f.k==='dust'){ctx.fillStyle=`rgba(120,105,85,${.6*(1-k)})`;for(let j=0;j<7;j++){ctx.beginPath();ctx.arc(p[0]+Math.cos(j)*k*f.s*22,p[1]+Math.sin(j*1.7)*k*f.s*10-k*20,8+k*14,0,7);ctx.fill()}}}
 DEBRIS();
 if(running){ctx.save();ctx.transform(HW,HH,-HW,HH,0,0);ctx.imageSmoothingEnabled=true;{const v=viewTiles();ctx.drawImage(fogCv,v[0],v[1],v[2],v[3],v[0],v[1],v[2],v[3])}ctx.restore()}
 NIGHT();WEATHER();WXSCREEN();GRADE();ED_OVERLAY();
 for(const id of sel){const e=ents.get(id);if(e)hpBar(e)}
 for(const u of units)if(!u.gar&&!selSet.has(u.id)&&u.hp<uMaxHp(u)&&(u.o===0||vis[(u.y|0)*W+(u.x|0)])&&S.t-(u.dmgT||-9)<4)hpBar(u);
 for(const b of blds)if(!selSet.has(b.id)&&b.built>=1&&b.hp<bMaxHp(b)&&S.t-(b.dmgT||-9)<5&&(b.o===0||vis[b.y*W+b.x]))hpBar(b);
 OVERLAYS(selSet);BIRDS();
 const sb=sel.length===1&&ents.get(sel[0]);if(sb&&sb.k==='b'&&sb.o===0&&sb.rally){const q=PJ(sb.rally.x,sb.rally.y,0);flagAt(q[0],q[1])}
 if(placing&&placing.tx!=null){const d=B[placing.type];const tiles=wallDrag(d)||d.road?wallLine(placing.ax??placing.tx,placing.ay??placing.ty,placing.tx,placing.ty):[[placing.tx,placing.ty]];
  tiles.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
  for(const [x,y] of tiles){const ok=canPlace(placing.type,x,y,0,false);if(placing.type==='airfield'){footprint(ctx,x+AIR_G.dx,y+AIR_G.dy,AIR_G.w,AIR_G.h);ctx.fillStyle=ok?'rgba(110,230,90,.22)':'rgba(240,70,50,.3)';ctx.fill();ctx.strokeStyle=ok?'#9cff7c':'#ff6a50';ctx.lineWidth=1.2;ctx.setLineDash([5,4]);ctx.stroke();ctx.setLineDash([])}footprint(ctx,x,y,d.w,d.h);ctx.fillStyle=ok?'rgba(110,230,90,.3)':'rgba(240,70,50,.4)';ctx.fill();ctx.strokeStyle=ok?'#9cff7c':'#ff6a50';ctx.lineWidth=1.5;ctx.stroke();
   ctx.globalAlpha=.6;if(d.road){const sp=placing.type==='rail'?railSprite(10):roadSprite(15),p=PJ(x,y,0);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}else if(d.flat){const sp=farmSprite(d.w,d.h,0,false),p=PJ(x,y,0);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}else{const c=(d.gate&&gateSprite({type:placing.type,o:0,open:0}))||bSprite(placing.type,P[0].style,0,bTier(0)),p=PJ(x,y,0);ctx.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/c.sc,c.height/c.sc)}ctx.globalAlpha=1}}
 ctx.setTransform(DPR,0,0,DPR,0,0);
 if(gest&&gest.type==='box'){const x=Math.min(gest.sx,gest.cx),y=Math.min(gest.sy,gest.cy),w=Math.abs(gest.cx-gest.sx),h=Math.abs(gest.cy-gest.sy);ctx.fillStyle='rgba(244,240,216,.12)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#f4f0d8';ctx.lineWidth=1.5;ctx.strokeRect(x+.5,y+.5,w,h)}}
function hpBar(e){let mx,x,y,w;if(e.k==='u'){if(e.gar)return;mx=uMaxHp(e);const p=PJ(e.x,e.y,0),tg=U[e.type].tag;w=tg==='cav'||tg==='sie'?30:22;x=p[0]-w/2;y=p[1]-(tg==='cav'?44:tg==='sie'?50:36)-airAlt(e)}
 else{mx=bMaxHp(e);const p=PJ(e.x+e.w/2,e.y+e.h/2,0);w=Math.min(72,e.w*22);x=p[0]-w/2;y=p[1]-(ZMX[e.type]||100)*.8}
 const f=clamp(e.hp/mx,0,1);ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-1,y-1,w+2,5);ctx.fillStyle=e.o===0?(f>.5?'#6fd25a':f>.25?'#e8c040':'#e85a3a'):'#e8483a';ctx.fillRect(x,y,w*f,3)}
function flagAt(x,y){ctx.strokeStyle='#2a1c10';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-20);ctx.stroke();ctx.fillStyle=PCOL[0];ctx.beginPath();ctx.moveTo(x,y-20);ctx.lineTo(x+12,y-16);ctx.lineTo(x,y-12);ctx.fill()}

/* ---------- minimap ---------- */
const mini=$('#mini');mini.width=288;mini.height=144;const mctx=mini.getContext('2d');const mcv=document.createElement('canvas');const mcx=mcv.getContext('2d');let mimg=null;
let pings=[];
const toMini=(x,y)=>{const a=144/W;return[(x-y)*a+144,(x+y)*a/2]};
function drawMini(){if(!mimg||mcv.width!==W){mcv.width=W;mcv.height=H;mimg=mcx.createImageData(W,H)}const d=mimg.data;for(let i=0;i<N;i++){const o=i*4;if(!explored[i]){d[o]=8;d[o+1]=6;d[o+2]=4;d[o+3]=255;continue}const t=resT[i];let c=ter[i]===1?(t===5?[90,140,190]:[44,92,150]):ter[i]===4?[122,112,104]:t===1?[38,82,34]:t===2?[230,190,50]:t===3?[160,158,150]:t===4?[190,80,100]:t===6?[96,88,84]:t===7?[160,120,70]:(S.biome==='desert'?[188,164,108]:S.biome==='snow'?[214,220,228]:[96,132,58]);if(!vis[i])c=c.map(v=>v*.55);d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}
 mcx.putImageData(mimg,0,0);for(const b of blds){if(b.o!==0&&!explored[b.y*W+b.x])continue;if(B[b.type].mine&&isEnemy(0,b.o)&&!(S&&S.spectate))continue;mcx.fillStyle=b.type==='field'?shade(PCOL[b.o],-.3):PCOL[b.o];mcx.fillRect(b.x,b.y,b.w,b.h)}
 for(const u of units){if(u.gar)continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;mcx.fillStyle=u.o===0?'#a9d0ff':'#ff9a8a';mcx.fillRect(Math.floor(u.x)-.5,Math.floor(u.y)-.5,1.6,1.6)}
 mctx.setTransform(1,0,0,1,0,0);mctx.clearRect(0,0,288,144);mctx.imageSmoothingEnabled=false;{const a=144/W;mctx.setTransform(a,a/2,-a,a/2,144,0)}mctx.drawImage(mcv,0,0);mctx.setTransform(1,0,0,1,0,0);
 const now=S?S.t:0;pings=pings.filter(p=>now-p.t<4);for(const p of pings){const m=toMini(p.x,p.y);mctx.strokeStyle='#ff4a3a';mctx.lineWidth=2.5;mctx.beginPath();mctx.arc(m[0],m[1],5+((now-p.t)*10)%12,0,7);mctx.stroke()}
 const cs=[toWorld(0,0),toWorld(VW,0),toWorld(VW,VH),toWorld(0,VH)].map(c=>toMini(c.x,c.y));mctx.strokeStyle='#fff';mctx.lineWidth=2;mctx.beginPath();mctx.moveTo(cs[0][0],cs[0][1]);for(const c of cs)mctx.lineTo(c[0],c[1]);mctx.closePath();mctx.stroke()}

function WATERFX(){if(!S)return;const t=performance.now()/1000;const cs=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];
 const x0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.x)))),x1=Math.min(W-1,Math.ceil(Math.max(...cs.map(c=>c.x)))),y0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.y)))),y1=Math.min(H-1,Math.ceil(Math.max(...cs.map(c=>c.y))));
 if((x1-x0)*(y1-y0)>9000)return;ctx.strokeStyle='rgba(235,248,255,.5)';ctx.lineWidth=1.2;ctx.beginPath();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]!==1)continue;const h=(x*73856093^y*19349663)>>>0;if(h%3)continue;const ph=(t*.5+(h%100)/100)%1;const p=PJ(x+.5+ph*.6-.3,y+.5,0);const w=6*Math.sin(ph*Math.PI);if(w<1)continue;ctx.moveTo(p[0]-w,p[1]);ctx.quadraticCurveTo(p[0],p[1]-2,p[0]+w,p[1])}ctx.stroke();
 if(SETS.gfx===0)return;const land=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]!==1&&ter[y*W+x]!==2;
 // sun glints
 ctx.fillStyle='#fffbe8';for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2)continue;const h=(x*2654435761^y*40503)>>>0;if(h%4)continue;const k=Math.sin(t*2.2+(h%628)/100);if(k<.86)continue;const p=PJ(x+(h%7)/7,y+(h%11)/11,0);ctx.globalAlpha=(k-.86)*6;ctx.fillRect(p[0]-1.6,p[1]-.4,3.2,.9);ctx.fillRect(p[0]-.4,p[1]-1.2,.9,2.4)}ctx.globalAlpha=1;
 // foam lapping at the shore
 ctx.strokeStyle='rgba(250,252,255,.7)';ctx.lineCap='round';for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2)continue;
  for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){if(!land(x+dx,y+dy))continue;const h=((x+dx*3)*73856093^(y+dy*5)*19349663)>>>0,ph=(t*.32+(h%100)/100)%1,reach=.5-.22*Math.sin(ph*Math.PI);
   const a=PJ(x+.5+dx*reach-dy*.45,y+.5+dy*reach-dx*.45,0),b=PJ(x+.5+dx*reach+dy*.45,y+.5+dy*reach+dx*.45,0);ctx.globalAlpha=.25+.45*Math.sin(ph*Math.PI);ctx.lineWidth=1.2+1.4*Math.sin(ph*Math.PI);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}}
 ctx.globalAlpha=1;ctx.lineCap='butt'}
function TERRITORY(cull){ctx.lineWidth=1.6;ctx.setLineDash([5,4]);for(let o=0;o<P.length;o++){ctx.strokeStyle=PCOL[o];ctx.globalAlpha=.75;ctx.beginPath();let n=0;
 for(const e of terrEdges){if(e[4]!==o)continue;if(!explored[Math.min(N-1,e[1]*W+e[0])]&&o!==0)continue;const a=PJ(e[0],e[1],0),b=PJ(e[2],e[3],0);if(!cull(a[0],a[1],0)&&!cull(b[0],b[1],0))continue;ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);n++}if(n)ctx.stroke()}ctx.setLineDash([]);ctx.globalAlpha=1}
function OVERLAYS(selSet){for(const u of units){if(!(u.flee>S.t)||u.gar||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))continue;const p=PJ(u.x,u.y,0);ctx.strokeStyle='#3a2a1a';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(p[0]+8,p[1]-30);ctx.lineTo(p[0]+8,p[1]-46);ctx.stroke();ctx.fillStyle='#f4f2ea';ctx.fillRect(p[0]+8,p[1]-46,9,6)}for(const u of units){if(!u.cargo||!u.cargo.length||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))continue;const p=PJ(u.x,u.y,0);ctx.fillStyle='rgba(20,14,8,.85)';ctx.beginPath();ctx.arc(p[0]+16,p[1]-30,7,0,7);ctx.fill();ctx.strokeStyle=PCOL[u.o];ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#fff';ctx.font='800 10px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(u.cargo.length,p[0]+16,p[1]-26.5);ctx.textAlign='left'}const now=S.t;
 for(const b of blds){if(b.o!==0&&!vis[(b.y|0)*W+(b.x|0)])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);const top=c[1]-(ZMX[b.type]||100)*.62;
  if(b.cp<cpMax(b)-1&&b.built>=1){const f=clamp(b.cp/cpMax(b),0,1),w=Math.min(72,b.w*22);ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(c[0]-w/2-1,top+5,w+2,5);ctx.fillStyle=PCOL[b.o];ctx.fillRect(c[0]-w/2,top+6,w*f,3);ctx.fillStyle=b.capBy!=null?PCOL[b.capBy]:'#888';ctx.fillRect(c[0]-w/2+w*f,top+6,w*(1-f),3)}
  if(b.gar.length&&(!isEnemy(0,b.o)||vis[b.y*W+b.x])){ctx.fillStyle='rgba(20,14,8,.85)';ctx.beginPath();ctx.arc(c[0]+18,top-2,8,0,7);ctx.fill();ctx.fillStyle='#f6ecd5';ctx.font='800 10px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(b.gar.length,c[0]+18,top+1.5)}
  launchDraw(ctx,b,c,top);
  if(b.type==='wonder'&&b.built>=1&&S.wonderWin){const left=Math.max(0,600-(now-b.wonderT));ctx.fillStyle='rgba(20,14,8,.85)';ctx.fillRect(c[0]-26,top-30,52,16);ctx.fillStyle=PCOL[b.o];ctx.font='800 11px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0'),c[0],top-18)}}
 for(const u of units){if(u.gar)continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0);
  if(u.rank>=3){const y=p[1]-40;ctx.fillStyle='#f2cf6a';ctx.strokeStyle='#5a3a10';ctx.lineWidth=.8;ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?2.2:5;ctx.lineTo(p[0]+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke()}
  else if(u.rank){ctx.fillStyle=u.rank===2?'#f2cf6a':'#d8d8d8';const y=p[1]-38;for(let k=0;k<u.rank;k++){ctx.beginPath();ctx.moveTo(p[0]-4,y+k*3);ctx.lineTo(p[0],y+k*3-2.5);ctx.lineTo(p[0]+4,y+k*3);ctx.lineTo(p[0]+4,y+k*3+1.3);ctx.lineTo(p[0],y+k*3-1.2);ctx.lineTo(p[0]-4,y+k*3+1.3);ctx.fill()}}
  if(ud(u).hero){ctx.strokeStyle=PCOL[u.o];ctx.globalAlpha=.35+.15*Math.sin(performance.now()/300);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p[0],p[1],7*HW*.7,7*HH*.7,0,0,7);ctx.stroke();ctx.globalAlpha=1}}}

/* ---------- ground detail, smoke and birds ---------- */
const decoCache={};let dirtM=null;
function decoSet(){const key=S.biome;if(decoCache[key])return decoCache[key];
 const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);g.lineCap='round';g.lineJoin='round';f(g,w,h);c.w=w;c.h=h;return c};
 const bm=S.biome;const grassC=bm==='desert'?['#a89058','#8a7440','#c4aa6a']:bm==='snow'?['#8a9a7a','#6a7a5e','#f4f6fa']:bm==='steppe'?['#b4ac5a','#8e8a3e','#d0c878']:['#4f8a2e','#3a6e22','#78b048'];
 const tuft=v=>mk(20,16,(g,w,h)=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(10,14,7,2,0,0,7);g.fill();const r=mulberry(50+v);
  for(let k=0;k<9;k++){const x=4+r()*12,lean=(r()-.5)*7,ht=5+r()*(bm==='steppe'||bm==='desert'?8:7);g.strokeStyle=grassC[k%3];g.lineWidth=1.1;g.beginPath();g.moveTo(x,14);g.quadraticCurveTo(x+lean*.3,14-ht*.6,x+lean,14-ht);g.stroke()}});
 const flowers=v=>mk(20,14,(g)=>{const r=mulberry(80+v);const col=[['#f4f0e6','#f0d040'],['#d860a0','#f8e0f0'],['#f0c030','#c07018'],['#7aa0f0','#f8f8ff']][v%4];
  for(let k=0;k<6;k++){const x=3+r()*14,y=5+r()*7;g.strokeStyle='#3f7a2a';g.lineWidth=.8;g.beginPath();g.moveTo(x,y+2.5);g.lineTo(x,y+.5);g.stroke();g.fillStyle=col[0];for(let p=0;p<5;p++){const a=p/5*6.28;g.beginPath();g.arc(x+Math.cos(a)*1.1,y+Math.sin(a)*.7,.8,0,7);g.fill()}g.fillStyle=col[1];g.beginPath();g.arc(x,y,.55,0,7);g.fill()}});
 const pebbles=v=>mk(18,10,(g)=>{const r=mulberry(110+v);const base=bm==='desert'?[170,130,90]:bm==='snow'?[120,120,128]:[130,124,112];
  for(let k=0;k<4+v;k++){const x=3+r()*12,y=3+r()*5,s=1+r()*2;const sh=r()*30;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+.5,y+1,s*1.2,s*.6,0,0,7);g.fill();g.fillStyle=`rgb(${base[0]+sh},${base[1]+sh},${base[2]+sh})`;g.beginPath();g.ellipse(x,y,s*1.1,s*.7,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(x-s*.3,y-s*.25,s*.4,s*.25,0,0,7);g.fill()}});
 const bush=v=>mk(22,18,(g)=>{g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(11,15,8,2.6,0,0,7);g.fill();const r=mulberry(140+v);
  const cs=bm==='desert'||bm==='steppe'?['#8a7c3c','#6e6230','#a89850']:bm==='snow'?['#4e6a4a','#3a5238','#f2f4f8']:['#3f7428','#2e5a1e','#5e9a3a'];
  for(let k=0;k<7;k++){const x=5+r()*12,y=7+r()*7,s=2.4+r()*2;g.fillStyle=cs[k%2];g.beginPath();g.arc(x,y,s,0,7);g.fill()}g.fillStyle=cs[2];for(let k=0;k<4;k++){g.beginPath();g.arc(6+r()*10,6+r()*4,1.5,0,7);g.fill()}});
 const mush=v=>mk(14,10,(g)=>{for(let k=0;k<3;k++){const x=3+k*4,y=7-(k%2);g.fillStyle='#efe6d0';g.fillRect(x-.5,y-2,1.2,3);g.fillStyle=v%2?'#c03028':'#a07850';g.beginPath();g.ellipse(x,y-2,2,1.3,0,Math.PI,0);g.fill();if(v%2){g.fillStyle='#fff';g.fillRect(x-.8,y-3,.6,.6)}}});
 const reeds=v=>mk(18,22,(g)=>{const r=mulberry(170+v);for(let k=0;k<8;k++){const x=4+r()*10,ht=10+r()*9,lean=(r()-.5)*4;g.strokeStyle=k%2?'#6a8a3a':'#8aa04a';g.lineWidth=1;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+lean*.4,20-ht*.6,x+lean,20-ht);g.stroke();if(k%3===0){g.fillStyle='#6a4020';g.beginPath();g.ellipse(x+lean*.9,20-ht+2,.9,2.2,0,0,7);g.fill()}}
  g.strokeStyle='rgba(220,240,255,.35)';g.lineWidth=.7;g.beginPath();g.ellipse(9,20,7,1.6,0,0,7);g.stroke()});
 const lily=v=>mk(20,10,(g)=>{const r=mulberry(200+v);for(let k=0;k<3;k++){const x=4+r()*12,y=3+r()*4,s=2.2+r();g.fillStyle=k%2?'#3e7a30':'#4e8e38';g.beginPath();g.ellipse(x,y,s,s*.55,0,.4,6.0);g.lineTo(x,y);g.fill()}if(v%2){g.fillStyle='#f6e8f0';g.beginPath();g.arc(10,4.5,1.1,0,7);g.fill();g.fillStyle='#f0c040';g.beginPath();g.arc(10,4.5,.4,0,7);g.fill()}});
 const shells=v=>mk(16,8,(g)=>{const r=mulberry(230+v);if(v%2){g.strokeStyle='#8a6a48';g.lineWidth=1.6;g.beginPath();g.moveTo(2,5);g.lineTo(13,3);g.stroke();g.strokeStyle='#6a4e34';g.lineWidth=.6;g.beginPath();g.moveTo(5,4.6);g.lineTo(7,2.4);g.stroke()}else for(let k=0;k<4;k++){g.fillStyle=['#f4e8dc','#e8c8b0','#fff4ea'][k%3];g.beginPath();g.arc(3+r()*10,2+r()*4,.9,0,7);g.fill()}});
 const scree=v=>{const c=pebbles(v+3);return c};
 const cracks=v=>mk(20,10,(g)=>{const r=mulberry(260+v);g.strokeStyle='rgba(120,90,50,.45)';g.lineWidth=.7;for(let k=0;k<3;k++){let x=3+r()*14,y=2+r()*6;g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++){x+=(r()-.5)*7;y+=(r()-.5)*3;g.lineTo(x,y)}g.stroke()}});
 const set={tuft:[0,1,2,3].map(tuft),flowers:[0,1,2,3].map(flowers),pebbles:[0,1,2].map(pebbles),bush:[0,1,2].map(bush),mush:[0,1].map(mush),reeds:[0,1,2].map(reeds),lily:[0,1].map(lily),shells:[0,1].map(shells),scree:[0,1,2].map(scree),cracks:[0,1].map(cracks)};
 decoCache[key]=set;return set}
function decoFor(i,x,y,h){const t=ter[i];if(resT[i]&&resT[i]!==5)return null;if(t===4)return null;if(occ[i]||(stripM&&stripM[i]))return null;const r=h%100;
 const nearT=(tv)=>{for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===tv)return true}return false};
 if(t===1){if(resT[i])return null;if(S.biome!=='temp'||!nearT(3)&&!nearT(0))return null;return r<10?'lily':r<22?'reeds':null}
 if(t===2)return r<55?'reeds':null;
 if(nearT(4))return r<70?'scree':null;
 if(t===3)return r<22?'shells':null;
 if(dirtM&&dirtM[i])return r<14?'pebbles':null;
 const b=S.biome;
 if(b==='desert')return r<18?'pebbles':r<30?'tuft':r<38?'bush':r<46?'cracks':null;
 if(b==='snow')return r<14?'tuft':r<24?'pebbles':r<30?'bush':null;
 if(b==='steppe')return r<40?'tuft':r<46?'pebbles':r<52?'bush':r<56?'flowers':null;
 return r<22?'tuft':r<32?'flowers':r<42?'pebbles':r<47?'bush':r<49?'mush':null}
function DETAIL(x0,x1,y0,y1,cull,showAll){if(cam.z<.4||(typeof SETS!=='undefined'&&SETS.gfx===0))return;const set=decoSet();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(!(showAll||explored[i]))continue;const h=((x*92837111)^(y*689287499)^S.seed)>>>0;const k=decoFor(i,x,y,h);if(!k)continue;
  const arr=set[k],sp=arr[(h>>>8)%arr.length];const ox=((h>>>12)%100)/100*.6+.2,oy=((h>>>18)%100)/100*.6+.2;const p=PJ(x+ox,y+oy,0);if(!cull(p[0],p[1],30))continue;ctx.drawImage(sp,p[0]-sp.w/2,p[1]-sp.h+2,sp.w,sp.h)}}
/* chimney smoke */
const SMOKE={tc:[[.35,-.62],[ -.2,-.7]],house:[[.18,-.8]],blacksmith:[[.2,-.75]],farmstead:[[.2,-.7]],storehouse:[[.1,-.7]],castle:[[.25,-.8]]};
function SMOKEFX(cull){if(SETS.gfx===0)return;const t=performance.now()/1000;ctx.save();
 for(const b of blds){const sm=SMOKE[b.type];if(!sm||b.built<1)continue;if(!vis[(b.y+1)*W+b.x+1]&&b.o!==0)continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);if(!cull(c[0],c[1],140))continue;const zm=ZMX[b.type]||100;
  for(let s=0;s<sm.length;s++){const bx=c[0]+sm[s][0]*b.w*16,by=c[1]+sm[s][1]*zm;for(let k=0;k<5;k++){const ph=((t*.35+k/5+b.id*.13+s*.3)%1);const yy=by-ph*34,xx=bx+Math.sin(ph*4+b.id)*4+ph*10;ctx.globalAlpha=(1-ph)*.5*(ph<.1?ph*10:1);ctx.fillStyle=ph<.3?'#e4e0d8':'#c4c0b8';ctx.beginPath();ctx.arc(xx,yy,3+ph*8,0,7);ctx.fill()}}}
 ctx.restore()}
/* birds */
let flock=null;
function BIRDS(){if(!S||!running||SETS.gfx===0)return;const t=performance.now()/1000;const vw=VW/cam.z,vh=VH/cam.z;
 if(!flock||flock.x>cam.x+vw+200||flock.x<cam.x-400||flock.y<cam.y-400||flock.y>cam.y+vh+300){if(flock&&t<flock.next)return;const dir=Math.random()<.5?1:-1;
  flock={x:dir>0?cam.x-150:cam.x+vw+150,y:cam.y+vh*(.15+Math.random()*.5),vx:dir*(40+Math.random()*25),vy:(Math.random()-.5)*12,n:3+((Math.random()*5)|0),t0:t,last:t,next:t+12+Math.random()*25};flock.next=t+12+Math.random()*25}
 const dt=Math.min(.1,t-flock.last);flock.last=t;flock.x+=flock.vx*dt;flock.y+=flock.vy*dt;
 for(let k=0;k<flock.n;k++){const row=Math.ceil(k/2),side=k%2?1:-1;const bx=flock.x-Math.sign(flock.vx)*row*14,by=flock.y+side*row*9;const flap=Math.sin(t*9+k*1.7)*3.2;
  ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(bx+20,by+70,3.5,1.3,0,0,7);ctx.fill();
  ctx.strokeStyle='#2a2622';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(bx-5,by-flap);ctx.quadraticCurveTo(bx-2,by-1,bx,by);ctx.quadraticCurveTo(bx+2,by-1,bx+5,by-flap);ctx.stroke()}}

/* ---------- sound effects and music (all generated, no files) ---------- */
const AU={ctx:null,master:null,sfxG:null,musG:null,noise:null,last:{},voices:0,set:{sfx:1,music:1},mus:{next:0,bar:0,step:0,timer:0,deg:0,phrase:0}};
try{const s=JSON.parse(localStorage.getItem('boc-audio')||'null');if(s)Object.assign(AU.set,s)}catch(e){}
function auSave(){try{localStorage.setItem('boc-audio',JSON.stringify(AU.set))}catch(e){}}
function auInit(){if(AU.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C();AU.ctx=c;
 AU.master=c.createGain();AU.master.gain.value=.9;const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=6;AU.master.connect(comp);comp.connect(c.destination);
 AU.sfxG=c.createGain();AU.sfxG.gain.value=AU.set.sfx?1:0;AU.sfxG.connect(AU.master);AU.musG=c.createGain();AU.musG.gain.value=AU.set.music?.55:0;AU.musG.connect(AU.master);
 const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=nb;
 try{const L=Math.floor(c.sampleRate*1.7),ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const dd=ir.getChannelData(ch);let lp=0;for(let i=0;i<L;i++){const k=1-i/L;lp=lp*.6+(Math.random()*2-1)*.4;dd[i]=lp*k*k*k*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}}AU.rev=c.createConvolver();AU.rev.buffer=ir;AU.revG=c.createGain();AU.revG.gain.value=.22;AU.rev.connect(AU.revG);AU.revG.connect(AU.sfxG)}catch(e){AU.rev=null}
 AU.mus.next=c.currentTime+.3;AU.mus.timer=setInterval(musTick,150)}catch(e){AU.ctx=null}}
addEventListener('pointerdown',()=>{auInit();if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume()},{capture:true});
document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend();else AU.ctx.resume()});
function auApply(){if(!AU.ctx)return;const t=AU.ctx.currentTime;AU.sfxG.gain.setTargetAtTime(AU.set.sfx?1:0,t,.05);AU.musG.gain.setTargetAtTime(AU.set.music?.55:0,t,.3)}
function toggleSnd(k){AU.set[k]=AU.set[k]?0:1;auSave();auApply();updSndBtns()}
function updSndBtns(){document.querySelectorAll('[data-snd]').forEach(b=>{const k=b.dataset.snd;b.textContent=(k==='sfx'?'Sound: ':'Music: ')+(AU.set[k]?'On':'Off');b.classList.toggle('on',!!AU.set[k])})}
document.querySelectorAll('[data-snd]').forEach(b=>b.onclick=()=>toggleSnd(b.dataset.snd));updSndBtns();
/* building blocks */
function tone(dest,type,f,t,dur,vol,o={}){const c=AU.ctx,os=c.createOscillator(),g=c.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.slide),t+dur);
 if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vib;lg.gain.value=f*.012;l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+.05)}
 const at=o.at||.004;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
 let n=os;if(o.lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;os.connect(fl);n=fl}else if(o.bp){const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=o.bp;fl.Q.value=o.q||4;os.connect(fl);n=fl}
 n.connect(g);g.connect(dest);os.start(t);os.stop(t+dur+.05)}
function noiz(dest,ft,f,t,dur,vol,o={}){const c=AU.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.noise;s.loop=dur>.6;s.playbackRate.value=o.rate||1;fl.type=ft;fl.frequency.setValueAtTime(f,t);if(o.to)fl.frequency.exponentialRampToValueAtTime(o.to,t+dur);fl.Q.value=o.q||1;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.at||.003));g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
/* realistic layers: inharmonic metal partials, modal resonators for wood and stone, filtered noise for air and debris */
function metal(d,t,v,f0,R,D,o={}){for(let k=0;k<R.length;k++){const f=f0*R[k]*(1+(Math.random()-.5)*.012);tone(d,'sine',f,t,D[k],(o.vol||.09)*v/(1+k*.35),{at:.001})}}
function knock(d,t,v,F,q,dur,vol){for(const f of F)noiz(d,'bandpass',f*(.95+Math.random()*.1),t,dur*(1-f/12000),vol*v,{q,at:.001})}
function grains(d,t,v,n,span,f,vol){for(let k=0;k<n;k++)noiz(d,'highpass',f*(.8+Math.random()*.5),t+Math.random()*span,.02+Math.random()*.03,vol*v*(.5+Math.random()*.6),{q:.8,at:.001})}
const SFX={
 clang:(d,t,v,p)=>{noiz(d,'highpass',2600,t,.035,.15*v,{at:.001});metal(d,t,v,(950+Math.random()*450)*p,[1,2.32,4.25,6.63,9.38],[.55,.38,.24,.16,.1],{vol:.08});noiz(d,'bandpass',3200,t+.01,.1,.05*v,{to:1700,q:3})},
 thud:(d,t,v,p)=>{knock(d,t,v,[170*p,410*p,880*p],6,.16,.32);noiz(d,'lowpass',300,t,.12,.3*v);tone(d,'sine',90*p,t,.14,.2*v,{slide:45});noiz(d,'bandpass',1300,t+.005,.05,.06*v,{q:1.2})},
 bow:(d,t,v,p)=>{tone(d,'triangle',175*p,t,.13,.12*v,{lp:1800,at:.001});tone(d,'sine',350*p,t,.08,.05*v);noiz(d,'bandpass',2600,t+.02,.3,.14*v,{to:650,q:1.3,at:.03})},
 gun:(d,t,v,p)=>{noiz(d,'highpass',1800,t,.03,.35*v,{at:.001});noiz(d,'bandpass',900*p,t,.16,.3*v,{to:260,q:.8});tone(d,'sine',150*p,t,.12,.22*v,{slide:50})},
 cannon:(d,t,v,p)=>{noiz(d,'lowpass',700,t,.5,.55*v,{to:120,at:.002});tone(d,'sine',95*p,t,.45,.5*v,{slide:32});noiz(d,'bandpass',1500,t,.06,.25*v,{q:.7})},
 sling:(d,t,v,p)=>{noiz(d,'bandpass',500,t,.22,.08*v,{to:1400,q:2,at:.08});noiz(d,'bandpass',1600,t+.22,.18,.12*v,{to:500,q:1.2});tone(d,'sine',70,t+.22,.15,.12*v,{slide:40})},
 chop:(d,t,v,p)=>{noiz(d,'highpass',3200,t,.014,.2*v,{at:.001});knock(d,t,v,[380*p,820*p,1450*p,2300*p],14,.2,.16);tone(d,'sine',120*p,t,.08,.14*v,{slide:80})},
 mine:(d,t,v,p)=>{metal(d,t,v,2200*p,[1,2.7,5.1],[.14,.09,.05],{vol:.05});knock(d,t,v,[1700*p,2600*p,3900*p],18,.1,.12);grains(d,t+.02,v,5,.16,2600,.05)},
 hammer:(d,t,v,p)=>{metal(d,t,v,1750*p,[1,2.6,4.9],[.12,.08,.04],{vol:.06});knock(d,t,v,[480*p,1050*p],10,.11,.16);noiz(d,'lowpass',400,t,.05,.1*v)},
 die:(d,t,v,p)=>{const f=(120+Math.random()*50)*p;tone(d,'sawtooth',f,t,.26,.11*v,{slide:f*.65,bp:620,q:5,at:.02});tone(d,'sawtooth',f,t,.26,.06*v,{slide:f*.65,bp:1150,q:6,at:.02});knock(d,t+.14,v,[110,260,520],5,.22,.25);noiz(d,'lowpass',500,t+.14,.18,.12*v)},
 crash:(d,t,v)=>{noiz(d,'lowpass',180,t,1.6,.45*v,{to:60,at:.02});tone(d,'sine',48,t,.9,.25*v,{slide:30});for(let k=0;k<11;k++){const tt=t+.05+Math.random()*1.1;Math.random()<.5?knock(d,tt,v,[300+Math.random()*200,700+Math.random()*300,1400],12,.18,.1):knock(d,tt,v,[1200+Math.random()*600,2500,3600],16,.12,.07)}noiz(d,'highpass',3000,t+.2,1.4,.06*v,{at:.3})},
 built:(d,t,v)=>{SFX.hammer(d,t,v,1);SFX.hammer(d,t+.17,v,1.06);metal(d,t+.38,v,660,[1,2,3.01,4.2],[1.2,.8,.5,.3],{vol:.035});metal(d,t+.5,v,990,[1,2,3.01],[1,.6,.4],{vol:.025})},
 ready:(d,t,v)=>{metal(d,t,v,660,[1,2,3.01,4.2],[1.1,.7,.45,.25],{vol:.05});metal(d,t+.08,v,990,[1,2.01],[.8,.5],{vol:.03})},
 ackS:(d,t,v,p)=>{noiz(d,'bandpass',2800,t,.06,.05*v,{q:5});tone(d,'sawtooth',135*p,t+.02,.16,.22*v,{bp:600,q:4,at:.025});tone(d,'sawtooth',135*p,t+.02,.16,.1*v,{bp:1150,q:5,at:.025})},
 ackV:(d,t,v,p)=>{tone(d,'sawtooth',230*p,t,.13,.12*v,{slide:200*p,bp:800,q:4,at:.02});tone(d,'sawtooth',230*p,t,.13,.07*v,{slide:200*p,bp:1700,q:5,at:.02})},
 chain:(d,t,v)=>{for(let k=0;k<10;k++){const tt=t+k*.065+Math.random()*.02;metal(d,tt,v,2400+Math.random()*900,[1,2.4],[.05,.03],{vol:.035});noiz(d,'bandpass',3000,tt,.04,.04*v,{q:4})}knock(d,t+.7,v,[90,200,420],6,.4,.3)},
 creak:(d,t,v)=>{for(let k=0;k<6;k++)tone(d,'sawtooth',150+k*12+Math.random()*20,t+k*.07,.12,.25*v,{slide:120+k*10,bp:900+k*80,q:10,at:.02});noiz(d,'lowpass',250,t,.5,.06*v,{at:.1})},
 thunder:(d,t,v)=>{noiz(d,'highpass',1500,t,.25,.3*v,{at:.002});noiz(d,'lowpass',900,t,.4,.3*v);noiz(d,'lowpass',220,t+.12,3,.45*v,{to:50,at:.15});noiz(d,'lowpass',120,t+.6,2.2,.3*v,{to:40,at:.3})},
 step:(d,t,v,p)=>{const sn=S&&S.biome==='snow',ds=S&&S.biome==='desert';if(sn){grains(d,t,v,4,.05,3000,.06);noiz(d,'lowpass',900,t,.06,.1*v)}else if(ds){noiz(d,'bandpass',2200*p,t,.07,.08*v,{q:.8})}else{noiz(d,'lowpass',420*p,t,.06,.16*v);noiz(d,'bandpass',1800*p,t,.035,.05*v,{q:1})}},
 hoof:(d,t,v,p)=>{for(const o of [0,.09,.27,.36])knock(d,t+o,v,[650*p,1250*p],9,.07,.45*(o%.27<.05?1:.7));noiz(d,'lowpass',300,t,.1,.05*v)},
 /* later ages: engines, propellers, rotors, automatic fire, shells, rockets, explosions, sirens, radio */
 engine:(d,t,v,p)=>{v*=1.2;noiz(d,'lowpass',160,t,.55,.3*v,{at:.08});for(let k=0;k<6;k++)tone(d,'sawtooth',(52+Math.random()*3)*p,t+k*.085,.09,.11*v,{lp:420,at:.01});noiz(d,'bandpass',2200,t,.5,.025*v,{q:2,at:.1})},
 prop:(d,t,v,p)=>{tone(d,'sawtooth',118*p,t,.7,.1*v,{lp:900,vib:19,at:.15});tone(d,'sawtooth',236*p,t,.7,.04*v,{lp:1600,vib:19,at:.15});noiz(d,'bandpass',700,t,.7,.05*v,{q:1.5,at:.2})},
 jet:(d,t,v,p)=>{v*=1.5;noiz(d,'bandpass',2600*p,t,.9,.14*v,{to:900,q:1.2,at:.25});noiz(d,'lowpass',300,t,.9,.16*v,{at:.3});tone(d,'sine',900*p,t,.8,.02*v,{slide:520,at:.2})},
 heli:(d,t,v,p)=>{v*=2;for(let k=0;k<5;k++){noiz(d,'lowpass',240,t+k*.11,.07,.34*v,{at:.004});noiz(d,'bandpass',1500,t+k*.11,.03,.05*v,{q:2})}tone(d,'sawtooth',88*p,t,.55,.05*v,{lp:500,at:.1})},
 mg:(d,t,v,p)=>{for(let k=0;k<4;k++){const tt=t+k*.062;noiz(d,'highpass',2000,tt,.022,.26*v,{at:.001});noiz(d,'bandpass',1000*p,tt,.07,.2*v,{to:320,q:.9});tone(d,'sine',170*p,tt,.05,.14*v,{slide:70})}},
 shell:(d,t,v,p)=>{noiz(d,'highpass',2400,t,.025,.4*v,{at:.001});noiz(d,'lowpass',900,t,.38,.55*v,{to:110,at:.002});tone(d,'sine',120*p,t,.3,.5*v,{slide:36});noiz(d,'bandpass',3000,t+.02,.25,.06*v,{to:800,q:1})},
 rocket:(d,t,v,p)=>{v*=1.8;noiz(d,'bandpass',700,t,.6,.2*v,{to:3200,q:1.4,at:.03});noiz(d,'lowpass',400,t,.25,.2*v);tone(d,'sawtooth',180*p,t,.5,.04*v,{slide:520,lp:1500,at:.03})},
 boom:(d,t,v,p)=>{noiz(d,'highpass',1800,t,.04,.35*v,{at:.001});noiz(d,'lowpass',1100,t,.7,.6*v,{to:70,at:.003});tone(d,'sine',72*p,t,.6,.55*v,{slide:28});noiz(d,'lowpass',160,t+.1,1.1,.3*v,{to:50,at:.08});grains(d,t+.15,v,6,.5,1800,.04)},
 siren:(d,t,v)=>{const c=AU.ctx;for(const dt of [0,.012]){const os=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();os.type='sawtooth';fl.type='lowpass';fl.frequency.value=1500;os.frequency.setValueAtTime(300,t);os.frequency.linearRampToValueAtTime(620+dt*400,t+1.3);os.frequency.linearRampToValueAtTime(330,t+2.6);os.frequency.linearRampToValueAtTime(620,t+3.8);os.frequency.linearRampToValueAtTime(260,t+5.2);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075*v,t+.4);g.gain.setValueAtTime(.075*v,t+4.4);g.gain.linearRampToValueAtTime(.0005,t+5.3);os.connect(fl);fl.connect(g);g.connect(d);os.start(t);os.stop(t+5.4)}},
 alarm:(d,t,v)=>{for(let k=0;k<6;k++)metal(d,t+k*.22,v,1250,[1,2.76,5.4],[.3,.2,.1],{vol:.07})},
 ackR:(d,t,v,p)=>{v*=2.2;noiz(d,'bandpass',2200,t,.05,.07*v,{q:3});tone(d,'square',880*p,t+.04,.06,.035*v,{lp:2400});tone(d,'sawtooth',150*p,t+.1,.14,.16*v,{bp:1200,q:6,at:.02});noiz(d,'bandpass',2600,t+.26,.07,.06*v,{q:3})},
 whistle:(d,t,v)=>{tone(d,'sine',1180,t,.9,.05*v,{at:.06,vib:6});tone(d,'sine',1570,t,.9,.035*v,{at:.06,vib:6});noiz(d,'bandpass',3000,t,.9,.04*v,{q:1.5,at:.05})},
 click:(d,t,v)=>{tone(d,'sine',1250,t,.035,.05*v)},
 horn:(d,t,v)=>{tone(d,'sawtooth',196,t,.45,.1*v,{lp:1000,vib:4.5,at:.08});tone(d,'sawtooth',196.6,t,.45,.05*v,{lp:2200,at:.08});tone(d,'sawtooth',262,t+.48,.8,.1*v,{lp:1100,vib:4.5,at:.08});tone(d,'sawtooth',263,t+.48,.8,.05*v,{lp:2400,at:.08});noiz(d,'bandpass',900,t,.3,.02*v,{q:2})},
 fanfare:(d,t,v)=>{[[392,0,.2],[523,.2,.2],[659,.4,.2],[784,.6,.7]].forEach(([f,o,l])=>{tone(d,'sawtooth',f,t+o,l,.065*v,{lp:2200,at:.03});tone(d,'sawtooth',f*1.004,t+o,l,.03*v,{lp:3000,at:.03});tone(d,'square',f/2,t+o,l,.025*v,{lp:800,at:.03})})},
 win:(d,t,v)=>{[[392,0],[523,.25],[659,.5],[784,.75],[1047,1.1]].forEach(([f,o],i)=>{tone(d,'sawtooth',f,t+o,i===4?1.6:.3,.07*v,{lp:2200,at:.03,vib:i===4?5:0});tone(d,'sawtooth',f*1.005,t+o,i===4?1.6:.3,.03*v,{lp:3000,at:.03})})},
 lose:(d,t,v)=>{[[294,0],[262,.4],[220,.8],[147,1.3]].forEach(([f,o],i)=>tone(d,'sawtooth',f,t+o,i===3?1.8:.45,.07*v,{lp:900,at:.05}))}};
const GAP={engine:.5,prop:.6,jet:.8,heli:.5,mg:.16,shell:.2,rocket:.25,boom:.22,siren:6,alarm:2,ackR:.25,whistle:3,gun:.07,cannon:.25,step:.09,hoof:.25,thunder:3,chain:.6,creak:.6,clang:.07,thud:.1,bow:.08,sling:.2,chop:.22,mine:.22,hammer:.18,die:.12,crash:.5,built:.4,ready:.3,ackS:.25,ackV:.25,click:.06,horn:2,fanfare:1,win:1,lose:1};
function sfx(name,x,y){if(name==='ackS'&&typeof viewPhase==='function'&&S&&viewPhase()>=7)name='ackR';if(!SFX[name]||!AU.ctx||!AU.set.sfx||!running&&name!=='win'&&name!=='lose'&&name!=='click')return;const c=AU.ctx,t=c.currentTime;if((AU.last[name]||0)+GAP[name]>t)return;let v=1;
 if(x!=null){const p=PJ(x,y,0),sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx<-80||sy<-80||sx>VW+80||sy>VH+80)return;v=clamp(cam.z,.45,1.15);const dx=sx/VW-.5;v*=1-Math.abs(dx)*.3}
 if(AU.voices>14)return;AU.last[name]=t;AU.voices++;setTimeout(()=>AU.voices--,250);let dest=AU.sfxG;
 try{if(x!=null&&c.createStereoPanner){const p=PJ(x,y,0),sx=(p[0]-cam.x)*cam.z/VW-.5,sy=(p[1]-cam.y)*cam.z/VH-.5;const inp=c.createGain(),lp=c.createBiquadFilter(),pn=c.createStereoPanner();lp.type='lowpass';lp.frequency.value=clamp(2200+15000*clamp((cam.z-.45)/.8,0,1)*(1-Math.min(1,Math.hypot(sx,sy))*.7),1500,18000);pn.pan.value=clamp(sx*1.5,-.85,.85);inp.connect(lp);lp.connect(pn);pn.connect(AU.sfxG);if(AU.rev){const sd=c.createGain();sd.gain.value=.35+.4*clamp(1-cam.z,0,1);pn.connect(sd);sd.connect(AU.rev);setTimeout(()=>{try{sd.disconnect()}catch(e){}},4000)}dest=inp;setTimeout(()=>{try{inp.disconnect();lp.disconnect();pn.disconnect()}catch(e){}},4000)}else if(AU.rev){const inp=c.createGain(),sd=c.createGain();sd.gain.value=.25;inp.connect(AU.sfxG);inp.connect(sd);sd.connect(AU.rev);dest=inp;setTimeout(()=>{try{inp.disconnect();sd.disconnect()}catch(e){}},4000)}}catch(e){dest=AU.sfxG}
 SFX[name](dest,t+.005,v,.92+Math.random()*.16)}
/* work sounds, called from the game tick */
function stepSfx(u){if(!AU.ctx||!AU.set.sfx||!u.mv)return;u.stT=(u.stT||Math.random()*.5)-DT;if(u.stT>0)return;const D=ud(u),cav=D.tag==='cav';if(u.air){u.stT=.75;sfx(u.type==='heli'?'heli':u.type==='fighter'||D.jet?'jet':'prop',u.x,u.y);return}if(D.ph>=7&&(D.tag==='sie'||D.legs===false||u.type==='armcar')&&u.type!=='mgun'){u.stT=.62;sfx('engine',u.x,u.y);return}u.stT=cav?.75:.42+Math.random()*.1;if(Math.random()<.5)sfx(cav?'hoof':'step',u.x,u.y)}
function workSfx(u){if(!AU.ctx||!AU.set.sfx)return;u.wsT=(u.wsT||Math.random())-DT;if(u.wsT>0)return;u.wsT=.75+Math.random()*.3;const t=u.task;if(!t)return;
 if(t.k==='build')sfx('hammer',u.x,u.y);else if(t.k==='gather'){const r=t.rt;sfx(r===1?'chop':r===2||r===3?'mine':null,u.x,u.y)}}
/* music: a calm medieval tune in D dorian with lute, drone, recorder and hand drum */
const SCALE=[0,2,3,5,7,9,10],CHORDS=[[0,2,4],[6,1,3],[0,2,4],[4,6,1],[3,5,0],[6,1,3],[4,6,1],[0,2,4]];
const nf=(deg,oct)=>{const o=Math.floor(deg/7);const s=SCALE[((deg%7)+7)%7];return 146.83*Math.pow(2,(s+12*(o+oct))/12)};
function pluck(t,f,vol,len=.9){tone(AU.musG,'triangle',f,t,len,vol,{lp:2400,at:.003});tone(AU.musG,'sine',f*2,t,len*.5,vol*.35,{at:.002});tone(AU.musG,'square',f,t,.05,vol*.12,{lp:1800})}
function musTick(){const c=AU.ctx;if(!c||!AU.set.music||document.hidden)return;const M=AU.mus;const lv=musEdge(c.currentTime+.05);const war=lv>=2||!!(running&&typeof lastAtk!=='undefined'&&lastAtk&&S&&S.t-lastAtk.t<25);
 /* the band follows the age: lute and recorder, then harpsichord, then a brass band, then strings and snare */
 const vp=running&&S&&typeof viewPhase==='function'?viewPhase():0,era=vp>=8?3:vp>=6?2:vp>=4?1:0;
 const beat=(war?.5:.68)*(era===2?.86:era===3?.92:1);while(M.next<c.currentTime+.6){const t=M.next,st=M.step%8,bar=M.bar%8,ch=CHORDS[bar];
  if(st===0){if(era===3){for(const k of ch)tone(AU.musG,'sawtooth',nf(k,0),t,beat*8.3,.011,{lp:1300,at:.7,vib:5});tone(AU.musG,'sawtooth',nf(ch[0],-2),t,beat*8,.02,{lp:300,at:.4})}
   else if(era===2)tone(AU.musG,'sine',nf(ch[0],-2),t,beat*8,.02,{at:.4});
   else{for(const k of [0,2])tone(AU.musG,'triangle',nf(ch[0],-1)*(k?1.5:1),t,beat*8.2,.018,{lp:600,at:.6});tone(AU.musG,'sine',nf(ch[0],-2),t,beat*8,.03,{at:.4})}}
  if(era===2){/* oom-pah: tuba on the beat, horns off it */if(st%4===0)tone(AU.musG,'square',nf(ch[st===0?0:2],-2),t,beat*.9,.04,{lp:420,at:.02});else if(st%2===0)for(const k of ch)tone(AU.musG,'sawtooth',nf(k,0),t,beat*.45,.012,{lp:1500,at:.02})}
  else if(era===3){if(st%2===0)tone(AU.musG,'triangle',nf(ch[(st/2)%3],-1),t,.3,.04,{lp:900,at:.004})}
  else if(st%2===0||Math.random()<.35){const pick=st%2===0?ch[(st/2)%3]:ch[Math.floor(Math.random()*3)];if(era===1){const f=nf(pick,st<4?0:1),vv=st===0?.03:.02;tone(AU.musG,'sawtooth',f,t,.5,vv,{lp:4800,at:.002});tone(AU.musG,'square',f*2,t,.22,vv*.3,{lp:6000,at:.002})}else pluck(t,nf(pick,st<4?0:1),st===0?.045:.03,.8)}
  if(M.phrase%2===1&&(st%2===0||Math.random()<.4)){M.deg=clamp(M.deg+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)],0,9);if(Math.random()<.5)M.deg=ch[Math.floor(Math.random()*3)]+(M.deg>5?7:0);
   if(Math.random()<.85){if(era===2){tone(AU.musG,'sawtooth',nf(M.deg,1),t,beat*(st%2?.8:1.5),.022,{at:.03,vib:5.5,lp:2300});tone(AU.musG,'sawtooth',nf(M.deg,1)*1.004,t,beat*(st%2?.8:1.5),.01,{at:.03,lp:3200})}else if(era===3)tone(AU.musG,'sawtooth',nf(M.deg,0),t,beat*(st%2?1:1.9),.026,{at:.09,vib:5,lp:1500});else tone(AU.musG,'sine',nf(M.deg,1),t,beat*(st%2?.9:1.7),.032,{at:.04,vib:5.5,lp:3000})}}
  if(st===0||st===4||(war&&st%2===0)){noiz(AU.musG,'lowpass',war?260:200,t,.18,war?.16:.09);tone(AU.musG,'sine',war?90:75,t,.18,war?.12:.07,{slide:45})}
  if(war&&st%2===1)noiz(AU.musG,'bandpass',2400,t,.04,.04,{q:3});
  if(era>=2&&(st%2===1||st===6)){noiz(AU.musG,'bandpass',1900,t,.07,era===2?.05:.035,{q:1.2});if(st===7&&bar%2===1)for(let k=1;k<4;k++)noiz(AU.musG,'bandpass',1900,t+k*beat/8,.04,.03,{q:1.2})}
  M.next+=beat/2;M.step++;if(M.step%8===0){M.bar++;if(M.bar%8===0)M.phrase++}}}
window.__sfxTest=async()=>{const out={};const save=AU.ctx,sn=AU.noise;for(const k of Object.keys(SFX)){const c=new OfflineAudioContext(1,44100*3,44100);AU.ctx=c;const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=nb;
 try{SFX[k](c.destination,0.01,1,1);const buf=await c.startRendering();const a=buf.getChannelData(0);let pk=0,ss=0,last=0;for(let i=0;i<a.length;i++){const q=Math.abs(a[i]);if(q>pk)pk=q;ss+=a[i]*a[i];if(q>.003)last=i}out[k]=[+pk.toFixed(2),+Math.sqrt(ss/a.length).toFixed(3),+(last/44100).toFixed(2)]}catch(e){out[k]='ERR '+e.message}}AU.ctx=save;AU.noise=sn;return out};

/* ---------- seasons, day and night ---------- */
const SEAS=['Spring','Summer','Autumn','Winter'],SEAS_LEN=240,DAY_LEN=360;
const seasonsOn=()=>!!(S&&S.opts&&S.opts.seasons!==0);
function seasonIx(){return seasonsOn()?Math.floor(S.t/SEAS_LEN)%4:1}
function nightF(){if(!seasonsOn())return 0;const c=-Math.cos(S.t/DAY_LEN*Math.PI*2);return clamp((c-.25)/.75,0,1)}
function seasonRate(k){const s=seasonIx();if(k==='farm')return s===3?.75:s===2?1.1:1;if(k==='berry')return s===3?.75:1;return 1}
let glowSp=null,flakes=null;
function mkGlow(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,190,90,.9)');gr.addColorStop(.35,'rgba(255,150,50,.35)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return c}
function SEASONTINT(){const s=seasonIx();if(!seasonsOn()||s<2)return;const t=(S.t%SEAS_LEN)/SEAS_LEN,edge=Math.min(1,t*8,(1-t)*8);
 const vw=VW/cam.z,vh=VH/cam.z;if(s===3){const a=(S.biome==='desert'?.1:S.biome==='snow'?.25:.42)*edge;ctx.fillStyle=`rgba(236,242,250,${a})`;ctx.fillRect(cam.x,cam.y,vw,vh)}
 else{ctx.fillStyle=`rgba(205,120,40,${.13*edge})`;ctx.fillRect(cam.x,cam.y,vw,vh)}}
function goldenF(){if(!seasonsOn())return 0;const c=-Math.cos(S.t/DAY_LEN*Math.PI*2);return clamp(1-Math.abs(c-.12)/.38,0,1)}
function NIGHT(){const n=nightF();const s=seasonIx();const snowing=seasonsOn()&&s===3&&S.biome!=='desert';const gold=SETS.gfx>0?goldenF():0;if(n<.02&&!snowing&&gold<.02)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 if(gold>=.02){ctx.globalCompositeOperation='soft-light';ctx.fillStyle=`rgba(255,128,40,${.55*gold})`;ctx.fillRect(0,0,VW,VH);ctx.globalCompositeOperation='source-over';const gr=ctx.createLinearGradient(0,0,0,VH);gr.addColorStop(0,`rgba(255,170,90,${.16*gold})`);gr.addColorStop(1,'rgba(255,170,90,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,VW,VH)}
 if(n>=.02){ctx.fillStyle=`rgba(12,20,52,${.48*n})`;ctx.fillRect(0,0,VW,VH);if(!glowSp)glowSp=mkGlow();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,n*1.3)*.55;
  for(const b of blds){if(b.built<1||B[b.type].flat||B[b.type].wall)continue;if(b.o!==0&&!vis[b.y*W+b.x])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,10);const sx=(c[0]-cam.x)*cam.z,sy=(c[1]-cam.y)*cam.z;if(sx<-120||sy<-120||sx>VW+120||sy>VH+120)continue;
   const r=(30+b.w*16)*cam.z*(1+.05*Math.sin(performance.now()/180+b.id));ctx.drawImage(glowSp,sx-r,sy-r*.7,r*2,r*1.4)}WINDOWS(n);NIGHTX(n);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
 if(snowing){const t=performance.now()/1000;if(!flakes)flakes=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*1.6,v:.04+Math.random()*.06,p:Math.random()*6}));
  const edge=Math.min(1,(S.t%SEAS_LEN)/SEAS_LEN*6,(1-(S.t%SEAS_LEN)/SEAS_LEN)*6);ctx.fillStyle=`rgba(255,255,255,${.75*edge})`;
  for(const f of flakes){const y=(f.y+t*f.v)%1,x=(f.x+Math.sin(t*.8+f.p)*.01+t*.008)%1;ctx.beginPath();ctx.arc(x*VW,y*VH,f.s*1.4,0,7);ctx.fill()}}
 ctx.restore()}
/* farmstead next to a field makes it better */
function nearMill(f){if(f.millT>S.t)return f.mill;f.millT=S.t+5;f.mill=blds.some(b=>b.o===f.o&&b.type==='farmstead'&&b.built>=1&&rectDist(b.x+b.w/2,b.y+b.h/2,f.x,f.y,f.w,f.h)<=3.2);return f.mill}
/* player color and roof choices */
const COLORS={blue:'#2f6fe0',red:'#d6392b',green:'#3a9a46',gold:'#d9a521',purple:'#8a4ad0',teal:'#1fa3a3',orange:'#e0742a'};
const ROOFS={red:{roof:'#a8492e',roofTex:'tile'},blue:{roof:'#3e5a8a',roofTex:'slate'},green:{roof:'#2e6a58',roofTex:'slate'},slate:{roof:'#585e6c',roofTex:'slate'},gold:{roof:'#c89a3a',roofTex:'tile'},black:{roof:'#33302e',roofTex:'slate'}};
function applyColors(o){const pick=COLORS[o&&o.color]||COLORS.blue;const rest=['blue','red','green','gold','purple','teal','orange'].map(k=>COLORS[k]).filter(c=>c!==pick);PCOL[0]=pick;for(let i=1;i<PCOL.length;i++)PCOL[i]=rest[i-1];sprC.clear();uC.clear()}

/* ---------- morale: badly beaten soldiers run for home ---------- */
let fleeToastT=-99;
function moraleTick(){if(peace())return;for(const u of units){if(u.gar||u.nav||!isMil(u))continue;const d=ud(u);if(d.hero||d.tag==='sie'||d.tag==='kng'||u.stance==='hold'||u.flee>S.t)continue;if(u.hp>uMaxHp(u)*.2)continue;
 let foe=0,friend=0;for(const e of units){if(e.gar||!isMil(e))continue;const dd=Math.abs(e.x-u.x)+Math.abs(e.y-u.y);if(dd>8)continue;if(isEnemy(u.o,e.o))foe++;else friend++}
 if(foe<2*Math.max(1,friend))continue;let home=null,hd=1e9;for(const b of blds){if(b.o!==u.o||b.built<1||!(b.type==='tc'||b.type==='castle'||b.type==='tower'))continue;const dd=Math.hypot(b.x-u.x,b.y-u.y);if(dd<hd){hd=dd;home=b}}if(!home)continue;
 u.flee=S.t+7;u.task={k:'move',x:home.x+home.w/2,y:home.y+home.h+.6};u.path=null;if(u.o===0&&S.t-fleeToastT>20){fleeToastT=S.t;toast('Some of your soldiers are fleeing!','bad',{x:u.x,y:u.y})}}}
/* ---------- weather: rain and storms ---------- */
const wxWet=()=>!!(S&&S.wx&&(S.wx.k==='rain'||S.wx.k==='storm'));
let flash=0,rainDrops=null;
function weatherTick(){if(!S)return;if(!S.wx)S.wx={k:'clear',until:0,next:S.t+200+Math.random()*200};const w=S.wx;if(!seasonsOn()){w.k='clear';return}
 if(w.k!=='clear'&&S.t>=w.until){w.k='clear';w.next=S.t+150+Math.random()*180;if(running)toast('The weather clears.')}
 else if(w.k==='clear'&&S.t>=w.next){if(seasonIx()===3){w.next=S.t+120;return}w.k=Math.random()<.3?'storm':'rain';w.until=S.t+60+Math.random()*70;if(running)toast(w.k==='storm'?'A storm rolls in: everyone moves slower, ships much slower, and arrows fly poorly.':'It starts to rain: units move a little slower and arrows do less damage.')}
 if(w.k==='storm'&&Math.random()<.12){flash=1;sfx('thunder')}}
function WEATHER(){if(!wxWet())return;const storm=S.wx.k==='storm';ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=storm?'rgba(18,24,40,.28)':'rgba(30,40,60,.16)';ctx.fillRect(0,0,VW,VH);
 if(!rainDrops)rainDrops=Array.from({length:160},()=>({x:Math.random(),y:Math.random(),l:.6+Math.random()*.8,v:.9+Math.random()*.6}));const t=performance.now()/1000;ctx.strokeStyle=storm?'rgba(200,215,235,.55)':'rgba(190,205,230,.45)';ctx.lineWidth=1;ctx.beginPath();
 const n=(storm?160:100)>>(SETS.gfx===0?2:0);for(let k=0;k<n;k++){const d=rainDrops[k];const y=((d.y+t*d.v*(storm?1.6:1.2))%1)*VH,x=((d.x+t*.05*(storm?3:1))%1)*VW;ctx.moveTo(x,y);ctx.lineTo(x-(storm?5:2.5)*d.l,y+12*d.l)}ctx.stroke();
 if(flash>0){ctx.fillStyle=`rgba(235,240,255,${flash*.55})`;ctx.fillRect(0,0,VW,VH);flash=Math.max(0,flash-.08)}ctx.restore()}

/* ---------- living towns: townsfolk, chickens, children, market stalls, lit windows ---------- */
const FOLK=[];let folkT=0,folkFor=null;const TUNIC=['#8a3a2a','#3a5a8a','#5a7a3a','#8a6a2a','#6a4a7a','#9a7a5a','#4a6a6a'];
const FSKIN=['#e8c4a0','#c89a72','#a8784e','#8a5a3a'];
function camTile(){const w=toWorld(innerWidth/2,innerHeight/2);return w}
function folkSpawn(){if(folkFor!==S){FOLK.length=0;folkFor=S}if(!S||S.editor)return;const c=camTile(),R=34/Math.max(.5,cam.z);
 for(let i=FOLK.length-1;i>=0;i--){const f=FOLK[i];const h=f.home&&ents.get(f.home);if(f.home&&(!h||h.dead||h.built<1)||Math.abs(f.x-c.x)>R+12||Math.abs(f.y-c.y)>R+12)FOLK.splice(i,1)}
 if(SETS.gfx===0){FOLK.length=0;return}
 const have=new Map();for(const f of FOLK)if(f.home)have.set(f.home+f.kind,(have.get(f.home+f.kind)||0)+1);
 const want=(b,kind,n)=>{const k=b.id+kind;let h=have.get(k)||0;while(h<n&&FOLK.length<70){FOLK.push(mkFolk(kind,b));h++}};
 for(const b of blds){if(b.built<1||b.dead)continue;if(Math.abs(b.x-c.x)>R||Math.abs(b.y-c.y)>R)continue;if(b.o!==0&&!explored[b.y*W+b.x])continue;
  if(b.type==='house'&&b.id%3!==0)want(b,'chick',b.id%2?1:2);else if(b.type==='farmstead'||b.type==='corral')want(b,'chick',3);else if(b.type==='tc')want(b,'kid',S.t%240<200?3:2);else if(b.type==='market'){want(b,'stall',2);want(b,'shop',3)}else if(b.type==='temple')want(b,'monk',1)}
 let roads=0;for(const f of FOLK)if(f.kind==='walk')roads++;const target=Math.min(12,Math.floor(roadsNear(c,R)/9));
 for(let k=roads;k<target&&FOLK.length<70;k++){const t=randRoad(c,R);if(t)FOLK.push({kind:'walk',x:t[0]+.5,y:t[1]+.5,tx:t[0]+.5,ty:t[1]+.5,c:TUNIC[(Math.random()*7)|0],sk:FSKIN[(Math.random()*4)|0],load:Math.random()<.5,ph:Math.random()*9,wait:0})}
 for(let i=FOLK.length-1;i>=0&&roads>target+2;i--)if(FOLK[i].kind==='walk'){FOLK.splice(i,1);roads--}}
function roadsNear(c,R){let n=0;const x0=Math.max(0,c.x-R|0),x1=Math.min(W-1,c.x+R|0),y0=Math.max(0,c.y-R|0),y1=Math.min(H-1,c.y+R|0);for(let y=y0;y<=y1;y+=1)for(let x=x0;x<=x1;x+=1)if(roadM&&roadM[y*W+x])n++;return n}
function randRoad(c,R){for(let g=0;g<60;g++){const x=clamp((c.x+(Math.random()*2-1)*R)|0,0,W-1),y=clamp((c.y+(Math.random()*2-1)*R)|0,0,H-1);if(roadM&&roadM[y*W+x]&&(vis[y*W+x]||explored[y*W+x]))return [x,y]}return null}
function mkFolk(kind,b){const ax=b.x+b.w/2,ay=b.y+b.h+.7;const f={kind,home:b.id,o:b.o,ax,ay,x:ax+(Math.random()-.5)*b.w,y:ay+Math.random()*.6,tx:ax,ty:ay,ph:Math.random()*9,wait:Math.random()*2,c:TUNIC[(Math.random()*7)|0],sk:FSKIN[(Math.random()*4)|0]};
 if(kind==='stall'){const k=FOLK.filter(q=>q.home===b.id&&q.kind==='stall').length;f.x=b.x+(k?b.w+.5:-.4);f.y=b.y+b.h-(k?.8:-.4);f.aw=k?'#c8443a':'#3a6aa8'}
 if(kind==='monk')f.c='#5a4a3a';return f}
const walkable=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return false;const i=(y|0)*W+(x|0);return ter[i]!==1&&ter[i]!==4&&!block[i]};
function folkUpdate(dt){if(!S||paused||!FOLK.length)return;for(const f of FOLK){f.ph+=dt;if(f.kind==='stall')continue;
 if(f.wait>0){f.wait-=dt;continue}const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy);const sp=f.kind==='kid'?1.5:f.kind==='chick'?.55:f.kind==='walk'?.75:.45;
 if(d<.06){if(f.kind==='walk'){const x=f.x|0,y=f.y|0;const n=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>{const xx=x+a,yy=y+b;return xx>=0&&yy>=0&&xx<W&&yy<H&&roadM&&roadM[yy*W+xx]});
   if(n.length){let pick=n[(Math.random()*n.length)|0];if(f.dx!=null&&n.length>1){const fw=n.find(([a,b])=>a===f.dx&&b===f.dy);if(fw&&Math.random()<.75)pick=fw}f.dx=pick[0];f.dy=pick[1];f.tx=x+pick[0]+.5;f.ty=y+pick[1]+.5}if(Math.random()<.04)f.wait=1+Math.random()*2}
  else{const r=f.kind==='kid'?2.6:f.kind==='chick'?1.8:1.2;for(let g=0;g<6;g++){const nx=f.ax+(Math.random()*2-1)*r,ny=f.ay+(Math.random()*2-1)*r*.8;if(walkable(nx,ny)){f.tx=nx;f.ty=ny;break}}f.wait=f.kind==='kid'?Math.random()*.6:f.kind==='chick'?.5+Math.random()*2.5:1+Math.random()*3}continue}
 const s=Math.min(d,sp*dt);f.x+=dx/d*s;f.y+=dy/d*s;f.fl=dx-dy<0}}
// townsfolk are painted too, in everyday colours so they read as townspeople, not your units
const FOLKC=new Map();
function folkSprite(f){const P0=P[f.o];if(!P0||typeof artOn!=='function'||!artOn())return null;const civ=P0.civ,reg=PEOPLE[civ]||'west',fb=REGFB[reg],t=f.kind==='monk'?'monk':'villager';
 const er=eraOf(f.o),L=[er?'u_'+t+'_'+er:null,er==='e3'||(er==='e1'&&t==='monk')?'u_'+t+'_e2':null,'u_'+t+'_'+civ,'u_'+t+'_'+reg,fb?'u_'+t+'_'+fb:null].filter(Boolean),key=L.join()+f.c;let c=FOLKC.get(key);if(c!==undefined)return c;const [n,im]=artPick(L);if(!n||!im){if(!n)FOLKC.set(key,null);return null}
 c=recolor(im,f.c);c.bf=(typeof ARTMETA!=='undefined'&&ARTMETA[n])||1;c.lc=legCentre(c);FOLKC.set(key,c);return c}
function drawFolk(g,f){if(f.kind!=='stall'&&f.kind!=='chick'){const c=folkSprite(f);if(c){const p=PJ(f.x,f.y,0),H=(f.kind==='kid'?17:27)/(c.bf||1),w=c.width*H/c.height;
  if(f._px!=null){const dx=(f.x-f._px)-(f.y-f._py);if(Math.abs(dx)>.0005)f._f=dx<0?-1:1}f._px=f.x;f._py=f.y;const mv=f.wait<=0;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(p[0],p[1],w*.28,2,0,0,7);g.fill();g.save();g.translate(p[0],p[1]);g.scale(f._f||1,1);
  if(mv&&SETS.gfx>0)walkDraw(g,c,w,H,-H*.97,false,false,f.ph*7,false);else g.drawImage(mipOf(c,H*cam.z*DPR),-w/2,-H*.97,w,H);g.restore();return}}
 const p0=PJ(f.x,f.y,0);g.save();g.translate(p0[0],p0[1]);g.scale(1.45,1.45);drawFolk2(g,f);g.restore()}
function drawFolk2(g,f){const x=0,y=0,mv=f.wait<=0&&f.kind!=='stall';const t=f.ph;
 if(f.kind==='stall'){g.fillStyle='#6b4a2c';g.fillRect(x-7,y-9,1.6,9);g.fillRect(x+5.4,y-9,1.6,9);g.fillStyle='#8a6a42';g.fillRect(x-7,y-4,14,3.5);g.fillStyle='#d8b060';g.beginPath();g.arc(x-3,y-4.4,1.6,0,7);g.arc(x+1,y-4.6,1.4,0,7);g.fill();g.fillStyle='#b8442a';g.beginPath();g.arc(x+4,y-4.4,1.3,0,7);g.fill();
  for(let k=0;k<5;k++){g.fillStyle=k%2?'#f0e6d0':f.aw;g.beginPath();g.moveTo(x-8+k*3.2,y-12);g.lineTo(x-4.8+k*3.2,y-12);g.lineTo(x-4.4+k*3.2,y-8.6);g.lineTo(x-7.6+k*3.2,y-8.6);g.fill()}return}
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y,f.kind==='chick'?2.6:3.4,1.2,0,0,7);g.fill();
 if(f.kind==='chick'){const peck=!mv&&Math.sin(t*6)>.6;const sx=f.fl?-1:1;
  // painted hen: bobs while walking, tips forward to peck
  const ci=typeof artOn==='function'&&artOn()&&ARTS.has('a_chicken')?artImg('a_chicken'):null;if(ci){const H=8,w=ci.width*H/ci.height;g.save();g.translate(x,y);g.scale(sx,1);if(peck)g.rotate(.35);g.drawImage(ci,-w/2,-H+(mv?Math.abs(Math.sin(t*14))*-.6:0),w,H);g.restore();return}g.fillStyle='#f4efe4';g.beginPath();g.ellipse(x,y-2.4,2.4,1.8,0,0,7);g.fill();g.beginPath();g.arc(x+sx*1.9,y-(peck?2.2:4.2),1.2,0,7);g.fill();g.fillStyle='#d8302a';g.fillRect(x+sx*1.6,y-(peck?3.6:5.6),1,1);g.fillStyle='#e8a030';g.fillRect(x+sx*(peck?2.8:2.9),y-(peck?2.2:4.2),1,.7);return}
 const sc=f.kind==='kid'?.62:1;const step=mv?Math.sin(t*(f.kind==='kid'?16:9))*1.6*sc:0;g.strokeStyle='#3a2a1a';g.lineWidth=1.1*sc;g.beginPath();g.moveTo(x-1*sc,y-5*sc);g.lineTo(x-1*sc+step,y);g.moveTo(x+1*sc,y-5*sc);g.lineTo(x+1*sc-step,y);g.stroke();
 g.fillStyle=f.c;g.beginPath();g.moveTo(x-2.6*sc,y-5*sc);g.lineTo(x+2.6*sc,y-5*sc);g.lineTo(x+2*sc,y-12*sc);g.lineTo(x-2*sc,y-12*sc);g.fill();
 g.fillStyle=f.sk;g.beginPath();g.arc(x,y-14*sc,2.2*sc,0,7);g.fill();if(f.kind==='monk'){g.fillStyle=f.c;g.beginPath();g.arc(x,y-14.6*sc,2.4*sc,Math.PI,0);g.fill()}
 if(f.kind==='walk'&&f.load){g.fillStyle='#a8823a';g.fillRect(x+(f.fl?-5:2.4),y-10,3,3)}if(f.kind==='shop'){g.fillStyle='#8a6a3a';g.beginPath();g.arc(x+(f.fl?-3:3),y-7,1.8,0,7);g.fill()}}
/* lit windows at night */
function WINDOWS(n){const t=performance.now()/1000;ctx.fillStyle='#ffd27a';for(const b of blds){if(b.built<1||b.dead)continue;const d=B[b.type];if(d.flat||d.wall||b.type==='field'||b.type==='sentry'||b.type==='well')continue;if(b.o!==0&&!vis[b.y*W+b.x])continue;
 const isArt=typeof bSprite==='function'&&(()=>{try{return bSprite(b.type,P[b.o].style,b.o,bTier(b.o)).art}catch(_){return 0}})();
 if(isArt){for(const [wx,wy,k] of [[b.x+b.w*.5,b.y+b.h+.05,0],[b.x+b.w+.05,b.y+b.h*.5,1]]){const p=PJ(wx,wy,13);const sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx<-30||sy<-30||sx>VW+30||sy>VH+30)continue;const s=cam.z,fl=.8+.2*Math.sin(t*9+b.id*3+k*2)+.1*Math.sin(t*23+k);
   ctx.globalAlpha=Math.min(1,n*1.5)*.7*fl;ctx.drawImage(glowSp,sx-16*s,sy-14*s,32*s,26*s);ctx.globalAlpha=Math.min(1,n*1.6);ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.ellipse(sx,sy-2*s,1.8*s*fl,3.6*s*fl,0,0,7);ctx.fill();ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.ellipse(sx,sy-1.3*s,.9*s,1.8*s*fl,0,0,7);ctx.fill()}ctx.fillStyle='#ffd27a';continue}
 const zh=Math.min(16,(ZMX[b.type]||60)*.18);for(const [wx,wy] of [[b.x+b.w*.3,b.y+b.h],[b.x+b.w*.7,b.y+b.h],[b.x+b.w,b.y+b.h*.35],[b.x+b.w,b.y+b.h*.72]]){const on=((b.id*7+(wx*13|0)+(wy*5|0))%5)!==0;if(!on)continue;const p=PJ(wx,wy,zh);const sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx<-20||sy<-20||sx>VW+20||sy>VH+20)continue;
  const fl=.75+.25*Math.sin(t*3+b.id+wx);const s=cam.z;ctx.globalAlpha=Math.min(1,n*1.4)*fl*.5;ctx.drawImage(glowSp,sx-9*s,sy-8*s,18*s,16*s);ctx.globalAlpha=Math.min(1,n*1.4)*fl;ctx.fillRect(sx-2.4*s,sy-3.4*s,4.8*s,6*s)}}ctx.globalAlpha=1}
/* ---------- combat tracking for adaptive music ---------- */
const COMBAT=[];let musLvl=0;
function noteHit(t){if(!S)return;COMBAT.push({x:t.x,y:t.y,t:S.t});if(COMBAT.length>240)COMBAT.splice(0,60)}
function musLevel(){if(!S||!running)return 0;const c=camTile(),R=22/Math.max(.5,cam.z);let n=0,mine=0;for(const h of COMBAT){if(S.t-h.t>6)continue;if(Math.abs(h.x-c.x)<R&&Math.abs(h.y-c.y)<R)n++;else mine+=.25}
 const lv=n+mine>=26?3:n+mine>=7?2:(lastAtk&&S.t-lastAtk.t<25)||n>0?1:0;return lv}
function musEdge(t){const lv=musLevel();const M=AU.mus;if(lv>=2&&(M.lvl||0)<2)hornCall(t);if(lv<2&&(M.lvl||0)>=2&&S&&running)resolveChord(t);M.lvl=lv;
 if(lv>=3&&M.rollBar!==M.bar){M.rollBar=M.bar;for(let k=0;k<6;k++)noiz(AU.musG,'lowpass',150,t+k*.07,.12,.1)}return lv}
function hornCall(t){for(const [f,d,o] of [[196,.45,0],[294,.45,.5],[392,1.1,1]])tone(AU.musG,'sawtooth',f,t+o,d,.035,{lp:1100,at:.06});tone(AU.musG,'sawtooth',98,t,2,.02,{lp:500,at:.3})}
function resolveChord(t){for(const f of [262,330,392,523])tone(AU.musG,'triangle',f,t,2.6,.02,{lp:2000,at:.2})}
/* ---------- ambient soundscape ---------- */
let ambLast={};
function ambTick(){const c=AU.ctx;if(!c||!AU.set.sfx||document.hidden||!S||!running||paused||S.editor)return;const t=c.currentTime+.02;const ct=camTile(),R=Math.min(30,16/Math.max(.45,cam.z));const zv=clamp(cam.z,.4,1.3);
 let water=0,grass=0,rock=0,n=0;for(let k=0;k<36;k++){const x=clamp((ct.x+(Math.random()*2-1)*R)|0,0,W-1),y=clamp((ct.y+(Math.random()*2-1)*R)|0,0,H-1);const v=ter[y*W+x];n++;if(v===1||v===2)water++;else if(v===4||elevL[y*W+x]>=2)rock++;else grass++}
 const nt=typeof nightF==='function'?nightF():0,sea=seasonsOn()?seasonIx():1;const near=ty=>blds.some(b=>b.type===ty&&b.built>=1&&Math.abs(b.x-ct.x)<R&&Math.abs(b.y-ct.y)<R&&(b.o===0||vis[b.y*W+b.x]));const due=(k,s)=>{if(S.t-(ambLast[k]||-99)<s)return false;ambLast[k]=S.t;return true};const v=x=>x*zv;
 if(water/n>.2&&due('wave',2.6))noiz(AU.sfxG,'lowpass',380,t,2.8,v(.05*Math.min(1,water/n*1.5)),{at:1.1,to:220});
 if(grass/n>.3&&nt<.3&&sea!==3&&Math.random()<.3&&due('bird',1.2)){const b=2600+Math.random()*1600;for(let k=0;k<2+(Math.random()*3|0);k++)tone(AU.sfxG,'sine',b+Math.random()*500,t+k*.11,.08,v(.012),{slide:b*1.25})}
 if(nt>.5&&grass/n>.2&&Math.random()<.55)for(let k=0;k<3;k++)noiz(AU.sfxG,'bandpass',4600,t+k*.05,.03,v(.012),{q:12});
 if((S.biome==='snow'||rock/n>.15||sea===3)&&Math.random()<.2&&due('wind',3))noiz(AU.sfxG,'bandpass',360,t,3.2,v(.035),{at:1.3,to:780,q:2});
 if((near('smith')||near('barracks')||near('workshop'))&&Math.random()<.4&&due('forge',.9)){tone(AU.sfxG,'triangle',1180+Math.random()*80,t,.18,v(.03));tone(AU.sfxG,'sine',2360,t,.1,v(.015))}
 if(near('market')&&Math.random()<.6)for(let k=0;k<3;k++)noiz(AU.sfxG,'bandpass',700+Math.random()*900,t+k*.09+Math.random()*.1,.07,v(.014),{q:6});
 if(FOLK.some(f=>f.kind==='chick')&&Math.random()<.12&&due('cluck',1.5))for(let k=0;k<2;k++)tone(AU.sfxG,'square',620+k*40,t+k*.12,.05,v(.008),{lp:1400});
 if(FOLK.some(f=>f.kind==='kid')&&Math.random()<.08&&due('kid',4))tone(AU.sfxG,'sine',900,t,.25,v(.012),{slide:1300,vib:8})}
setInterval(ambTick,420);setInterval(()=>{if(running&&!paused)folkSpawn()},1800);

/* ---------- frozen winters ---------- */
let iceM=null,iceFor=null,iceCv=null;
function iceMap(){if(iceFor===S&&iceM&&iceM.length===N)return iceM;iceFor=S;iceCv=null;iceM=new Uint8Array(N);const land=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]!==1&&ter[y*W+x]!==2;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===2){iceM[i]=1;continue}if(ter[i]!==1)continue;
  const span=(dx,dy)=>{let a=0,b=0;for(let k=1;k<=4;k++){if(!a&&land(x+dx*k,y+dy*k))a=k;if(!b&&land(x-dx*k,y-dy*k))b=k}return a&&b&&a+b<=6};
  if(span(1,0)||span(0,1)||span(1,1)||span(1,-1))iceM[i]=1}return iceM}
const iced=i=>S&&S.frozen&&iceM&&iceM[i]===1;
function iceTick(){if(!S||S.editor)return;const want=seasonsOn()&&seasonIx()===3&&S.biome!=='desert'&&(S.t%SEAS_LEN)>15;if(!!S.frozen===want)return;iceMap();
 let any=false;for(let i=0;i<N;i++)if(iceM[i]&&ter[i]===1){any=true;break}if(!any&&!iceM.some(v=>v)){S.frozen=want;return}
 S.frozen=want;iceCv=null;
 if(want)toast('The rivers have frozen! Armies can march across the ice, but ships cannot sail through it.','good');
 else{let n=0;for(const u of units){if(u.gar||u.nav)continue;const i=(u.y|0)*W+(u.x|0);if(ter[i]===1&&iceM[i]){const sp=spotsNear({x:u.x,y:u.y},1,false)[0];if(sp){u.x=sp.x;u.y=sp.y}else{u.hp=0;hit(u,1,-1,0)}u.path=null;n++}}
  toast('Spring thaw: the ice breaks up'+(n?' and troops scramble ashore.':'.'))}}
function ICE(){if(!S||!S.frozen)return;if(!iceCv){iceMap();iceCv=document.createElement('canvas');iceCv.width=W;iceCv.height=H;const g=iceCv.getContext('2d');const d=g.createImageData(W,H);
  for(let i=0;i<N;i++)if(iceM[i]){const h=(i*2654435761>>>0)%40;d.data.set([214+h%20,232+h%14,246,ter[i]===2?215:230],i*4)}g.putImageData(d,0,0)}
 ctx.save();ctx.transform(HW,HH,-HW,HH,0,0);ctx.imageSmoothingEnabled=true;{const v=viewTiles();ctx.drawImage(iceCv,v[0],v[1],v[2],v[3],v[0],v[1],v[2],v[3])}ctx.restore()}
/* ---------- screen shake, debris and haptics ---------- */
let SHAKE=0;const DEB=[];
function onScreen(x,y){const p=PJ(x,y,0);return p[0]>cam.x-60&&p[0]<cam.x+VW/cam.z+60&&p[1]>cam.y-60&&p[1]<cam.y+VH/cam.z+60}
function impact(x,y,amt,deb,col,buzz){if(!onScreen(x,y))return;if(SETS.gfx!==0)SHAKE=Math.min(14,SHAKE+amt);for(let k=0;k<deb&&DEB.length<260;k++){const a=Math.random()*6.283,s=.6+Math.random()*2.2;DEB.push({x,y,z:4+Math.random()*10,vx:Math.cos(a)*s,vy:Math.sin(a)*s,vz:30+Math.random()*60,r:1.2+Math.random()*2.4,c:col[(Math.random()*col.length)|0],rot:Math.random()*6,vr:(Math.random()-.5)*14,t:0})}
 if(buzz&&SETS.vib&&navigator.vibrate)try{navigator.vibrate(buzz)}catch(e){}}
function shk(){if(SHAKE<.15){SHAKE=0;return [0,0]}const s=SHAKE;SHAKE*=.86;return [(Math.random()*2-1)*s,(Math.random()*2-1)*s]}
function debUpdate(dt){if(!DEB.length||paused)return;for(let i=DEB.length-1;i>=0;i--){const d=DEB[i];d.t+=dt;d.x+=d.vx*dt*.5;d.y+=d.vy*dt*.5;d.vz-=140*dt;d.z+=d.vz*dt;d.rot+=d.vr*dt;if(d.z<0){d.z=0;d.vz=-d.vz*.3;d.vx*=.5;d.vy*=.5;d.vr*=.5}if(d.t>2.6)DEB.splice(i,1)}}
function DEBRIS(){for(const d of DEB){const p=PJ(d.x,d.y,d.z);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(d.rot);ctx.globalAlpha=Math.min(1,(2.6-d.t)*1.5);ctx.fillStyle=d.c;ctx.fillRect(-d.r,-d.r*.7,d.r*2,d.r*1.4);ctx.restore()}ctx.globalAlpha=1}
const DEBC_STONE=['#8a8478','#6a645a','#a8a294','#5a4a3a'],DEBC_WOOD=['#8a6a42','#6b4a2c','#a8823a','#5a3a20'];
const debCol=b=>/wall|tower|castle|gate|wonder/.test(b.type)||(b.tier||P[b.o]&&P[b.o].phase)>=2?DEBC_STONE:DEBC_WOOD;
/* ---------- banner-bearers and drummers ---------- */
function markBanner(grp,w){if(grp.length<6)return;const mel=grp.filter(u=>{const d=ud(u);return d.tag!=='sie'&&!(uRng(u)>0)});if(!mel.length)return;
 let f=null,fd=1e9,dr=null,dd=-1;for(const u of mel){const d=Math.hypot(u.task.x-w.x,u.task.y-w.y);if(d<fd){fd=d;f=u}}for(const u of grp){if(u===f||ud(u).tag==='sie')continue;const d=Math.hypot(u.task.x-w.x,u.task.y-w.y);if(d>dd){dd=d;dr=u}}
 for(const u of grp){u.flagB=0;u.drumB=0}if(f)f.flagB=1;if(dr&&grp.length>=10)dr.drumB=1}
function drawBanner(g,u,p){const marching=u.mv;const t=performance.now()/1000;if(u.flagB){const top=p[1]-64;g.strokeStyle='#3a2a18';g.lineWidth=2;g.beginPath();g.moveTo(p[0]+5,p[1]-6);g.lineTo(p[0]+5,top);g.stroke();
  const col=PCOL[u.o];g.fillStyle=col;g.beginPath();g.moveTo(p[0]+5,top+1);for(let k=0;k<=6;k++)g.lineTo(p[0]+5+k*3.4,top+1+Math.sin(t*(marching?7:3)+k*.9)*1.3);for(let k=6;k>=0;k--)g.lineTo(p[0]+5+k*3.4,top+19+Math.sin(t*(marching?7:3)+k*.9)*1.3);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.6;g.stroke();
  if(u.o===0&&typeof armsCanvas==='function')g.drawImage(armsCanvas(18,22),p[0]+10,top+3.5,10,12.2)}
 if(u.drumB){const by=p[1]-10+(marching&&Math.sin(t*9)>.7?-.6:0);g.fillStyle='#8a3a2a';g.fillRect(p[0]-9,by,6,5);g.fillStyle='#e8dcc0';g.beginPath();g.ellipse(p[0]-6,by,3,1.2,0,0,7);g.fill();g.strokeStyle='#e8c050';g.lineWidth=.5;g.beginPath();g.moveTo(p[0]-9,by);g.lineTo(p[0]-3,by+5);g.moveTo(p[0]-3,by);g.lineTo(p[0]-9,by+5);g.stroke()}}
let drumT=0;
function drumTick(){const c=AU.ctx;if(!c||!AU.set.sfx||!S||!running||paused)return;const d=units.find(u=>u.drumB&&u.mv&&!u.dead&&onScreen(u.x,u.y)&&(u.o===0||vis[(u.y|0)*W+(u.x|0)]));if(!d)return;const t=c.currentTime+.02;drumT++;
 const v=clamp(cam.z,.4,1.2);noiz(AU.sfxG,'lowpass',180,t,.16,.09*v);tone(AU.sfxG,'sine',95,t,.16,.07*v,{slide:55});if(drumT%4===2){noiz(AU.sfxG,'lowpass',260,t+.21,.1,.05*v);tone(AU.sfxG,'sine',120,t+.21,.1,.04*v,{slide:70})}}
setInterval(drumTick,430);

/* ---------- battle aftermath: fallen gear, banners and crows ---------- */
const AFTER=[],CROWS=[];let afterFor=null;
function noteFallen(u){if(!S||u.nav||ud(u).tag==='sie')return;if(afterFor!==S){AFTER.length=0;CROWS.length=0;afterFor=S}if(AFTER.length>260)AFTER.splice(0,40);const h=(u.id*2654435761)>>>0;
 AFTER.push({x:u.x+((h%7)-3)*.05,y:u.y+((h>>3)%7-3)*.05,t:S.t,k:ud(u).gun?(h%3?'rifle':'helm'):ud(u).tag==='cav'&&h%3===0?'horse':['sword','shield','spear','helm','arrow','shield'][h%6],rot:(h%628)/100,c:PCOL[u.o]||'#888',flag:u.flagB})}
function afterTick(){if(!S||afterFor!==S)return;for(let i=AFTER.length-1;i>=0;i--)if(S.t-AFTER[i].t>200)AFTER.splice(i,1);
 for(let i=CROWS.length-1;i>=0;i--)if(S.t>CROWS[i].until)CROWS.splice(i,1);if(CROWS.length>=10||Math.random()>.25)return;
 const fresh=AFTER.filter(a=>S.t-a.t<150);if(fresh.length<8)return;const a=fresh[(Math.random()*fresh.length)|0];const n=fresh.filter(b=>Math.abs(b.x-a.x)<4&&Math.abs(b.y-a.y)<4).length;if(n<6||CROWS.some(c=>Math.abs(c.x-a.x)<4&&Math.abs(c.y-a.y)<4))return;
 for(let k=0;k<2+(Math.random()*3|0);k++)CROWS.push({x:a.x+(Math.random()-.5)*3,y:a.y+(Math.random()-.5)*3,until:S.t+60+Math.random()*60,ph:Math.random()*9,hop:0})}
function AFTERMATH(cull){if(!S||afterFor!==S)return;const t=performance.now()/1000;for(const a of AFTER){const i=(a.y|0)*W+(a.x|0);if(!explored[i])continue;const p=PJ(a.x,a.y,0);if(!cull(p[0],p[1],20))continue;const age=S.t-a.t;ctx.globalAlpha=Math.min(1,(200-age)/30);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(a.rot);
  if(a.k==='rifle'){ctx.fillStyle='#5a3a20';ctx.fillRect(-8,-1,7,2);ctx.fillStyle='#2c2c30';ctx.fillRect(-1,-.6,9,1.2)}else if(a.k==='sword'){ctx.fillStyle='#b8bcc4';ctx.fillRect(-6,-.6,10,1.2);ctx.fillStyle='#5a3a20';ctx.fillRect(-8,-1.4,2.4,2.8)}else if(a.k==='spear'){ctx.fillStyle='#6b4a2c';ctx.fillRect(-9,-.5,16,1);ctx.fillStyle='#b8bcc4';ctx.fillRect(7,-1,3,2)}
  else if(a.k==='shield'){ctx.fillStyle=a.c;ctx.beginPath();ctx.ellipse(0,0,4,2.4,0,0,7);ctx.fill();ctx.strokeStyle='#3a2a18';ctx.lineWidth=.7;ctx.stroke()}else if(a.k==='helm'){ctx.fillStyle='#8a8e96';ctx.beginPath();ctx.arc(0,0,2.6,Math.PI,0);ctx.fill()}
  else if(a.k==='arrow'){ctx.strokeStyle='#5a3a20';ctx.lineWidth=.8;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-4+k*3,-2+k);ctx.lineTo(-1+k*3,-7+k);ctx.stroke()}}
  else if(a.k==='horse'){ctx.fillStyle='rgba(70,45,28,.85)';ctx.beginPath();ctx.ellipse(0,0,8,3,0,0,7);ctx.fill()}
  ctx.restore();if(a.flag){ctx.strokeStyle='#3a2a18';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+10,p[1]-22);ctx.stroke();ctx.fillStyle=a.c;ctx.beginPath();ctx.moveTo(p[0]+10,p[1]-22);ctx.lineTo(p[0]+18,p[1]-18);ctx.lineTo(p[0]+9,p[1]-15);ctx.fill()}}ctx.globalAlpha=1;
 for(const c of CROWS){const p=PJ(c.x,c.y,0);if(!cull(p[0],p[1],20)||!vis[(c.y|0)*W+(c.x|0)])continue;const peck=Math.sin(t*5+c.ph)>.5,hop=Math.max(0,Math.sin(t*1.7+c.ph*3))>.97?3:0;
  ctx.fillStyle='#141418';ctx.beginPath();ctx.ellipse(p[0],p[1]-3-hop,3.2,2,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(p[0]+(peck?3.6:2.6),p[1]-(peck?2.6:5.4)-hop,1.5,0,7);ctx.fill();ctx.fillStyle='#d8a020';ctx.fillRect(p[0]+(peck?4.8:3.8),p[1]-(peck?2.6:5.6)-hop,1.6,.8);ctx.fillStyle='#141418';ctx.fillRect(p[0]-5,p[1]-4-hop,2.6,1.4)}}
/* ---------- weather events: lightning, fog, floods ---------- */
let LFLASH=0,BOLT=null;
function wxEventTick(){if(!S||!S.wx||S.editor)return;const w=S.wx;
 if(w.k==='storm'&&Math.random()<.06){const vb=blds.filter(b=>b.built>=1&&!B[b.type].flat&&!B[b.type].wall);if(vb.length&&Math.random()<.4){const b=vb[(Math.random()*vb.length)|0];BOLT={x:b.x+b.w/2,y:b.y+b.h/2,t:performance.now()};b.burn=1;hit(b,bMaxHp(b)*.08,-1,0);LFLASH=1;sfx('thunder');if(b.o===0)toast(`Lightning strikes your ${B[b.type].n.toLowerCase()}! It is on fire.`,'bad',{x:b.x+1,y:b.y+1});if(typeof chron==='function'&&b.o===0)chron(`Lightning struck our ${B[b.type].n.toLowerCase()} ${where(b.x,b.y)} and set it ablaze.`)}}
 if(w.k==='clear'&&S.t>=w.next-1&&!w.fogDone&&seasonsOn()&&Math.random()<.35&&(seasonIx()===2||seasonIx()===0)){w.k='fog';w.until=S.t+70+Math.random()*50;w.fogDone=1;if(running)toast('A thick fog rolls in: everyone sees much less.')}
 if(w.k==='clear')w.fogDone=0;
 if(w.k==='storm'&&seasonIx()===0&&!S.flood&&S.t>(S.floodNext||0)){S.flood=S.t+80;S.floodNext=S.t+600;let n=0;for(const u of units){if(u.gar||u.nav)continue;const i=(u.y|0)*W+(u.x|0);if(ter[i]===2&&!(S.frozen)){const sp=spotsNear({x:u.x,y:u.y},1,false)[0];if(sp){u.x=sp.x;u.y=sp.y;u.path=null;n++}}}
  if(running)toast('Spring floods! The fords and shallows are too deep to wade for a while.','bad');if(typeof chron==='function')chron('Spring floods swelled the rivers and drowned the fords.')}
 if(S.flood&&S.t>S.flood){S.flood=0;if(running)toast('The floodwaters recede. The fords can be crossed again.')}}
const flooded=i=>S&&S.flood>S.t&&ter[i]===2&&!(S.frozen&&iceM&&iceM[i]);
function WXFX(){if(!S)return;const t=performance.now();
 if(S.flood>S.t){ctx.save();ctx.transform(HW,HH,-HW,HH,0,0);if(!WXFX.cv||WXFX.for!==S){WXFX.for=S;WXFX.cv=document.createElement('canvas');WXFX.cv.width=W;WXFX.cv.height=H;const g=WXFX.cv.getContext('2d'),d=g.createImageData(W,H);for(let i=0;i<N;i++)if(ter[i]===2)d.data.set([40,80,140,170],i*4);g.putImageData(d,0,0)}ctx.imageSmoothingEnabled=true;{const v=viewTiles();ctx.drawImage(WXFX.cv,v[0],v[1],v[2],v[3],v[0],v[1],v[2],v[3])}ctx.restore()}
 if(BOLT&&t-BOLT.t<350){const p=PJ(BOLT.x,BOLT.y,0);ctx.save();ctx.strokeStyle='rgba(235,240,255,.95)';ctx.lineWidth=3;ctx.shadowColor='#bcd4ff';ctx.shadowBlur=14;ctx.beginPath();let x=p[0]+(Math.random()-.5)*40,y=p[1]-420;ctx.moveTo(x,y);while(y<p[1]-30){y+=30+Math.random()*30;x+=(Math.random()-.5)*36;ctx.lineTo(x,y)}ctx.lineTo(p[0],p[1]-30);ctx.stroke();ctx.restore()}}
function WXSCREEN(){if(!S)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);if(S.wx&&S.wx.k==='fog'){const t=performance.now()/1000;for(let k=0;k<6;k++){const x=((t*14+k*230)%(VW+400))-200,y=(k*97)%VH;const gr=ctx.createRadialGradient(x,y,0,x,y,260);gr.addColorStop(0,'rgba(225,228,232,.32)');gr.addColorStop(1,'rgba(225,228,232,0)');ctx.fillStyle=gr;ctx.fillRect(x-260,y-260,520,520)}ctx.fillStyle='rgba(210,214,220,.22)';ctx.fillRect(0,0,VW,VH)}
 if(LFLASH>0){ctx.fillStyle=`rgba(240,244,255,${LFLASH*.55})`;ctx.fillRect(0,0,VW,VH);LFLASH=Math.max(0,LFLASH-.08)}ctx.restore()}
/* ---------- close-ups: sharper sprites, names and colors at high zoom ---------- */
const HI_Z=1.7;
function closeUpFx(g,u,p){if(cam.z<HI_Z)return;const d=ud(u);if(u.o===0&&(d.tag==='inf'||d.tag==='cav')&&typeof armsCanvas==='function'&&!S.hot){const y=p[1]-(d.tag==='cav'?50:32);g.drawImage(armsCanvas(18,22),p[0]-3.2,y,6.4,7.8)}
 if(u.vn&&(u.o===0||vis[(u.y|0)*W+(u.x|0)])){g.font='700 7px Cinzel,serif';g.textAlign='center';g.fillStyle='rgba(0,0,0,.6)';g.fillText(vetName(u),p[0]+.6,p[1]-62.4);g.fillStyle=u.rank>=3?'#f2cf6a':'#f0e6d0';g.fillText(vetName(u),p[0],p[1]-63)}}
/* ---------- visual polish: soft shadows, colour grade, shoreline foam ---------- */
let TT=0,_shd=null,_grade=null;
function SHD(){if(_shd)return _shd;const c=document.createElement('canvas');c.width=64;c.height=24;const g=c.getContext('2d');g.setTransform(1,0,0,24/64,0,0);
 const gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(10,8,4,.46)');gr.addColorStop(.55,'rgba(10,8,4,.3)');gr.addColorStop(1,'rgba(10,8,4,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return _shd=c}
function GRADE(){if(typeof SETS!=='undefined'&&SETS.gfx===0)return;if(!_grade||_grade.w!==VW||_grade.h!==VH){const c=document.createElement('canvas');const s=Math.min(1,480/Math.max(VW,VH));c.width=Math.ceil(VW*s);c.height=Math.ceil(VH*s);const g=c.getContext('2d');
  const lg=g.createLinearGradient(0,0,c.width*.4,c.height);lg.addColorStop(0,'rgba(255,240,200,.12)');lg.addColorStop(.6,'rgba(255,240,200,.03)');lg.addColorStop(1,'rgba(40,40,60,.05)');g.fillStyle=lg;g.fillRect(0,0,c.width,c.height);
  const rg=g.createRadialGradient(c.width/2,c.height*.48,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.max(c.width,c.height)*.75);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(20,14,4,.16)');g.fillStyle=rg;g.fillRect(0,0,c.width,c.height);
  _grade=c;c.w=VW;c.h=VH}
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(_grade,0,0,VW,VH);ctx.restore()}
let shoreM=null,shoreFor=null;
function shoreMask(){if(shoreFor===ter&&shoreM&&(S.t|0)%30!==0)return shoreM;shoreFor=ter;shoreM=new Uint8Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(ter[i]!==1)continue;let m=0;if(ter[i-W]!==1)m|=1;if(ter[i+1]!==1)m|=2;if(ter[i+W]!==1)m|=4;if(ter[i-1]!==1)m|=8;shoreM[i]=m}return shoreM}
function SHOREFX(){if(!S||(typeof SETS!=='undefined'&&SETS.gfx===0))return;const m=shoreMask();const cs=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];
 const x0=Math.max(1,Math.floor(Math.min(...cs.map(c=>c.x)))),x1=Math.min(W-2,Math.ceil(Math.max(...cs.map(c=>c.x)))),y0=Math.max(1,Math.floor(Math.min(...cs.map(c=>c.y)))),y1=Math.min(H-2,Math.ceil(Math.max(...cs.map(c=>c.y))));if((x1-x0)*(y1-y0)>12000)return;
 const E=[[0,0,1,0,0,1],[1,0,1,1,-1,0],[0,1,1,1,0,-1],[0,0,0,1,1,0]];
 for(const pass of [0,1]){ctx.beginPath();for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x,mm=m[i];if(!mm)continue;const h=(x*73856093^y*19349663)>>>0;
   const w=(Math.sin(TT*1.3+(h%50)*.2)+1)/2;const off=pass?.1+w*.22:.05+w*.08;
   for(let k=0;k<4;k++){if(!(mm&(1<<k)))continue;const e=E[k];const ax=x+e[0]+e[4]*off,ay=y+e[1]+e[5]*off,bx=x+e[2]+e[4]*off,by=y+e[3]+e[5]*off;const a=PJ(ax,ay,0),b=PJ(bx,by,0),c=PJ((ax+bx)/2+e[4]*.06,(ay+by)/2+e[5]*.06,0);ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(c[0],c[1],b[0],b[1])}}
  ctx.strokeStyle=pass?`rgba(240,250,255,${.22+.1*Math.sin(TT*1.3)})`:'rgba(245,250,250,.55)';ctx.lineWidth=pass?1.2:2.2;ctx.stroke()}}

/* fine ground detail: a world-space texture of grass blades / sand grain, masked to land */
let gdC=null,gdP=null,gdBiome=null,landCv=null,landFor=null;
function landMaskCv(){if(landCv&&landFor===ter&&(S.t|0)%30!==1)return landCv;landFor=ter;landCv=landCv||document.createElement('canvas');landCv.width=W;landCv.height=H;const g=landCv.getContext('2d');const id=g.createImageData(W,H);
 for(let i=0;i<N;i++){const t=ter[i];id.data[i*4+3]=t===1||t===4?0:t===2?90:t===3?160:dirtM&&dirtM[i]?60:255}g.putImageData(id,0,0);return landCv}
function gdPattern(){if(gdP&&gdBiome===S.biome)return gdP;gdBiome=S.biome;const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');const R=mulberry(4242);
 const pal={temp:['rgba(18,40,8,.34)','rgba(190,225,120,.22)','rgba(60,90,30,.28)'],steppe:['rgba(60,50,10,.3)','rgba(240,230,150,.22)','rgba(110,100,40,.26)'],desert:['rgba(90,60,30,.22)','rgba(255,240,200,.22)','rgba(150,110,60,.2)'],snow:['rgba(120,140,170,.22)','rgba(255,255,255,.4)','rgba(170,185,205,.2)']}[S.biome]||['rgba(18,40,8,.34)','rgba(190,225,120,.22)','rgba(60,90,30,.28)'];
 const blades=S.biome==='temp'||S.biome==='steppe';for(let k=0;k<(blades?340:260);k++){const x=R()*96,y=R()*96;g.fillStyle=pal[k%3];if(blades){const h=1.6+R()*2.4,l=(R()-.5)*1.4;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+l,y);g.lineTo(x+.9,y+h);g.fill()}else{const s=.6+R()*1.2;g.fillRect(x,y,s,s*.6)}}
 for(let k=0;k<4;k++)for(const dx of [-96,0,96])for(const dy of [-96,0,96]){}
 gdP=ctx.createPattern(c,'repeat');return gdP}
let gdK=null;
function GROUNDDETAIL(){if(typeof SETS!=='undefined'&&SETS.gfx<2||cam.z<.62)return;const z=cam.z;if(!gdC)gdC=document.createElement('canvas');const sc=Math.min(DPR,2),M=160;
 const need=!gdK||gdK.z!==z||gdK.vw!==VW||gdK.vh!==VH||gdK.ter!==ter||Math.abs(cam.x-gdK.x)*z>M*.8||Math.abs(cam.y-gdK.y)*z>M*.8||(S.t|0)%30===1&&gdK.t!==(S.t|0);
 if(need){const cw=Math.ceil((VW+2*M)*sc),ch=Math.ceil((VH+2*M)*sc);if(gdC.width!==cw||gdC.height!==ch){gdC.width=cw;gdC.height=ch}const ox=cam.x-M/z,oy=cam.y-M/z;
  const g=gdC.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);g.setTransform(sc*z,0,0,sc*z,-ox*z*sc,-oy*z*sc);g.fillStyle=gdPattern();g.fillRect(ox,oy,(VW+2*M)/z,(VH+2*M)/z);
  g.globalCompositeOperation='destination-in';g.imageSmoothingEnabled=true;g.save();g.transform(HW,HH,-HW,HH,0,0);g.drawImage(landMaskCv(),0,0);g.restore();g.globalCompositeOperation='source-over';gdK={z,vw:VW,vh:VH,ter,x:cam.x,y:cam.y,ox,oy,t:S.t|0}}
 ctx.save();ctx.globalAlpha=clamp((z-.62)/.4,0,1);ctx.drawImage(gdC,gdK.ox,gdK.oy,gdC.width/(sc*z),gdC.height/(sc*z));ctx.restore()}
/* ---------- painted art: AI-painted buildings, people and animals, swapped in over the drawn art when present ---------- */
const ARTS=new Set(typeof ARTLIST!=='undefined'?ARTLIST:[]);const ARTI={};const artC=new Map();
const PEOPLE={english:'west',french:'west',germans:'west',castilians:'west',poles:'west',vikings:'norse',celts:'norse',scots:'norse',rus:'norse',japanese:'east',chinese:'east',koreans:'east',mongols:'steppe',byzantines:'mid',saracens:'mid',ottomans:'mid',persians:'mid',malians:'africa',ethiopians:'africa'};
const artOn=()=>typeof SETS==='undefined'||SETS.art!==0;
// a painting counts as ready only once it is decoded (in the background), so its first draw does not stall a frame
function artImg(n){if(!ARTS.has(n))return null;let a=ARTI[n];if(!a){a=ARTI[n]={ok:false};const im=new Image();const fin=()=>{if(a.ok)return;a.ok=true;a.im=im;for(const k of [...sprC.keys()])if(sprC.get(k)&&sprC.get(k).artMiss)sprC.delete(k);for(const k of [...artC.keys()])if(k.startsWith('miss|'))artC.delete(k);if(/^t_(wall|pal|cob|field|cliff|grass|sand|snow)/.test(n))ptexReset()};im.onload=()=>{if(im.decode)im.decode().then(fin,fin);else fin()};im.onerror=()=>{ARTS.delete(n)};im.src='art/'+n+'.webp'}return a.ok?a.im:null}
// painted surface textures for pieces that join their neighbours (walls, palisades, roads, fields); when one arrives, the drawn copies are rebuilt
function ptexImg(n){if(!artOn()||!ARTS.has(n))return null;return artImg(n)}
function ptexReset(){for(const k of [...sprC.keys()]){const t=k.split('|')[0];if(B[t]&&B[t].wall)sprC.delete(k)}if(typeof roadC!=='undefined')for(const k in roadC)delete roadC[k];if(typeof farmC!=='undefined')farmC.clear();if(typeof cliffC!=='undefined')for(const k in cliffC)delete cliffC[k]}
function artPick(list){for(const n of list){if(ARTS.has(n)){const im=artImg(n);return im?[n,im]:[n,null]}}return [null,null]}
function hexHsl(h){const n=parseInt(h.slice(1),16);let r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let H=0,S=0;const L=(mx+mn)/2;if(mx!==mn){const d=mx-mn;S=L>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H/=6}return [H,S,L]}
/* team colour: shift the painted royal-blue cloth to the player's colour */
function recolor(im,col){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);if(!col)return c;
 const [TH,TS,TL]=hexHsl(col);if(Math.abs(TH-hexHsl('#2f6fe0')[0])<.01)return c;const id=g.getImageData(0,0,c.width,c.height),d=id.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<20)continue;const r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255;const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(mx!==b||mx-mn<.12)continue;const dl=mx-mn,L=(mx+mn)/2,S=L>.5?dl/(2-mx-mn):dl/(mx+mn);let H=(r-gg)/dl+4;H/=6;if(H<.53||H>.72||S<.25)continue;
  const nS=Math.min(1,S*(.55+TS*.6)),nL=Math.min(.95,Math.max(.04,L+(TL-.48)*.55));const q=nL<.5?nL*(1+nS):nL+nS-nL*nS,p2=2*nL-q;const hf=t=>{t=(t+1)%1;return t<1/6?p2+(q-p2)*6*t:t<.5?q:t<2/3?p2+(q-p2)*(2/3-t)*6:p2};
  d[i]=hf(TH+1/3)*255;d[i+1]=hf(TH)*255;d[i+2]=hf(TH-1/3)*255}
 g.putImageData(id,0,0);return c}
/* buildings: civ first, then architecture style, then the drawn model */
function artBld(type,sk,o,civ,er){if(!artOn()||B[type].wall||B[type].flat||B[type].road)return null;const [n,im]=artPick([er?'b_'+type+'_'+er:'','b_'+type+'_'+civ,'b_'+type+'_'+sk,type==='dock'?'e_dock':'b_'+type]);if(!n)return null;if(!im){return 'wait'}
 const d=B[type],Wt=(d.w+d.h)*HW*(ART_BW[type]||1.06);const c=recolor(im,PCOL[o]!=null?PCOL[o]:null);const sc=im.width/Wt,Ht=im.height/sc;
 c.sc=sc;c.ox=Wt/2-(d.w-d.h)*HW/2;c.oy=Ht-(d.w+d.h)*HH-Wt*.018;c.art=1;return c}
const ART_BW={bunker:1.25,btower:1.35,well:1.3,sentry:1.35,outpost:1.4,tower:1.4,house:1.12,wonder:1.04,castle:1.05};
/* people, animals, siege and ships */
const ART_H={vil:29,inf:31,arc:30,mon:30,kng:33,spy:29,cav:38,trd:30,sie:42,shp:46,ani:16};
const ART_AH={sheep:15,deer:22,boar:16,wolf:17,bandit:30};
const REGFB={steppe:'east',africa:'mid',norse:'west',east:'west',mid:'west'};
function unitArtName(u){if(u.type==='sheep')return ['a_sheep'];if(U[u.type]&&U[u.type].art)u={type:U[u.type].art,o:u.o};const t=u.type==='cog'?'merchant':u.type==='mangonel_'?'':u.type,civ=P[u.o]&&P[u.o].civ,reg=PEOPLE[civ]||'west';const fb=REGFB[reg],er=typeof eraOf==='function'?eraOf(u.o):'';return [er?'u_'+t+'_'+er:null,er==='e3'?'u_'+t+'_e2':null,'u_'+t+'_'+civ,'u_'+t+'_'+reg,fb?'u_'+t+'_'+fb:null,'u_'+t].filter(Boolean)}
function artSprite(names,o){const key=names.join(',')+'|'+o;let c=artC.get(key);if(c)return c;const [n,im]=artPick(names);if(!n||!im){if(!n)artC.set(key,null);return null}c=recolor(im,o!=null&&o>=0?PCOL[o]:null);c.bf=(typeof ARTMETA!=='undefined'&&ARTMETA[n])||1;c.lc=legCentre(c);artC.set(key,c);return c}
function legCentre(c){try{const h=c.height,w=c.width,y0=Math.floor(h*.8),d=c.getContext('2d').getImageData(0,y0,w,h-y0).data;let sx=0,n=0;for(let y=0;y<h-y0;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>100){sx+=x;n++}return n?sx/n/w:.5}catch(_){return .5}}
// Real walking: the legs of the painting are cut into strips and swung like pendulums from the hip,
// the forward leg lifting as it swings; horses alternate front and back legs. Phase follows ground distance.
// Paintings are much bigger than they appear on screen (a 256 px soldier is drawn about 50 px tall, a 640 px building
// about 250). Shrinking a big image on every draw is slow on phone graphics chips, so half-size copies are made once
// (halved step by step, which also looks cleaner) and the smallest copy that is still big enough is drawn instead.
let mipFr=0,mipNew=0;
function mipOf(c,need){if(!c||!(need>0))return c;let L=0,h=c.height;while(L<3&&h/2>=need*1.15&&h/2>=24){h/=2;L++}if(!L)return c;const M=c._mip||(c._mip=[]);for(let l=L;l>=1;l--)if(M[l])return l===L?M[l]:(mipMake(c,L)||M[l]);return mipMake(c,L)||c}
function mipMake(c,L){const fr=(performance.now()/16)|0;if(fr!==mipFr){mipFr=fr;mipNew=0}if(mipNew>=3)return null;mipNew++;const M=c._mip;let src=c;for(let l=1;l<=L;l++){if(!M[l]){const d=document.createElement('canvas');d.width=Math.max(1,Math.round(c.width/(1<<l)));d.height=Math.max(1,Math.round(c.height/(1<<l)));const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,d.width,d.height);M[l]=d}src=M[l]}return M[L]}
// Walk cycles are drawn once into a strip of ready-made frames, at about the size they appear on screen, and reused:
// one image draw per walking unit instead of 17 (37 for a horse), and from a small image instead of the full painting.
// Zoomed far in (where the strip would be no smaller than the painting) units are drawn the detailed way.
const WF_N=16,WF_B=[48,64,96,128,192,256];let wfFr=0,wfNew=0;
function walkStrip(c,w,H,quad,back,gfx,hb){const key=(quad?1:0)+'|'+(back?1:0)+'|'+(gfx?1:0)+'|'+hb+'|'+Math.round(H*8);const M=c._wf||(c._wf=new Map());let a=M.get(key);if(a)return a;
 const fr=(performance.now()/16)|0;if(fr!==wfFr){wfFr=fr;wfNew=0}if(wfNew>=2)return null;wfNew++;
 const q=hb/H,px=.14*H+1.5,cwd=Math.ceil((w+2*px)*q),chd=Math.ceil((H+3)*q);const cv2=document.createElement('canvas');cv2.width=cwd*WF_N;cv2.height=chd;const g2=cv2.getContext('2d');g2.imageSmoothingQuality='high';
 for(let i=0;i<WF_N;i++){g2.setTransform(1,0,0,1,0,0);g2.save();g2.beginPath();g2.rect(i*cwd,0,cwd,chd);g2.clip();g2.setTransform(q,0,0,q,i*cwd+(w/2+px)*q,1.5*q);walkDrawRaw(g2,c,w,H,0,quad,back,(i+.5)/WF_N*6.2832,gfx);g2.restore()}
 a={cv:cv2,cwd,chd,q,px};M.set(key,a);return a}
function walkDraw(g,c,w,H,y0,quad,back,ph,gfx){const m=g.getTransform(),need=H*Math.hypot(m.a,m.b);let hb=0;for(const b of WF_B)if(b>=need){hb=b;break}
 if(!hb||hb>=c.height)return walkDrawRaw(g,c,w,H,y0,quad,back,ph,gfx);
 const a=walkStrip(c,w,H,quad,back,gfx,hb);if(!a)return walkDrawRaw(g,c,w,H,y0,quad,back,ph,gfx);
 let t=ph/6.2832;t-=Math.floor(t);const i=Math.min(WF_N-1,(t*WF_N)|0);g.drawImage(a.cv,i*a.cwd,0,a.cwd,a.chd,-w/2-a.px,y0-1.5,a.cwd/a.q,a.chd/a.q)}
function walkDrawRaw(g,c,w,H,y0,quad,back,ph,gfx){if(quad&&(c.bf||1)>.6&&c.height/c.width<1.6)return horseWalk(g,c,w,H,y0,back,ph,gfx);const k=H/c.height,cw=c.width,ch=c.height,lf=(quad?.31:.47)*(c.bf||1),hy=Math.round(ch*(1-lf)),Lh=ch-hy,lc=Math.round((c.lc||.5)*cw),s=Math.sin(ph),co=Math.cos(ph);
 const rise=Math.abs(co)*(quad?.55:.4);g.drawImage(c,0,0,cw,hy+1,-w/2,y0-rise,w,(hy+1)*k);
 const N=gfx?8:5,A=(quad?.2:.24)*Lh,Lift=(quad?.16:.13)*Lh;
 for(let i=0;i<N;i++){const sy=hy+Lh*i/N,sh=Lh/N+1,dm=(i+.5)/N,r=rise*(1-dm);let ox1=0,ox2=0,oy1=0,oy2=0;
  if(!back){ox1=s*A*dm;ox2=-s*A*dm;oy1=-Math.max(0,co)*Lift*dm*dm;oy2=-Math.max(0,-co)*Lift*dm*dm}
  else{oy1=-Math.max(0,s)*Lift*1.3*dm;oy2=-Math.max(0,-s)*Lift*1.3*dm;ox1=-s*A*.25*dm;ox2=s*A*.25*dm}
  g.drawImage(c,0,sy,lc,sh,-w/2+ox1*k,y0+(sy+oy1)*k-r,lc*k,sh*k);g.drawImage(c,lc,sy,cw-lc,sh,-w/2+(lc+ox2)*k,y0+(sy+oy2)*k-r,(cw-lc)*k,sh*k)}}
// Actions: the upper body pivots at the hips (riders at the waist) while the feet stay planted.
const easeIO=x=>x<0?0:x>1?1:x*x*(3-2*x);
function actCurve(mode,p){if(mode==='strike'){if(p<.55)return{a:-.2*easeIO(p/.55),dx:-.6*easeIO(p/.55)};if(p<.68){const k=easeIO((p-.55)/.13);return{a:-.2+.52*k,dx:-.6+2.2*k,dy:1.6*k}}const k=easeIO((p-.68)/.32);return{a:.32*(1-k),dx:1.6*(1-k),dy:1.6*(1-k)}}
 if(mode==='gentle'){const k=.5-.5*Math.cos(p*6.2832);return{a:.13*k,dx:.6*k,dy:.8*k}}
 if(mode==='melee'){if(p<.2){const k=easeIO(p/.2);return{a:-.16+.5*k,dx:3*k,dy:.8*k}}const k=easeIO((p-.2)/.8);return{a:.34*(1-k),dx:3*(1-k),dy:.8*(1-k)}}
 if(mode==='shoot'){const k=Math.sin(Math.PI*Math.min(1,p*1.4));return{a:-.08*k,dx:-1*k}}return{a:0,dx:0}}
function actDraw(g,c,w,H,y0,quad,mode,p){const k=H/c.height,cw=c.width,ch=c.height,lf=(quad?.6:.47)*(c.bf||1),hy=Math.round(ch*(1-lf)),lc=(c.lc||.5)*cw,m=actCurve(mode,p);
 const whole=quad?m.dx*.35:0;g.drawImage(c,0,hy-1,cw,ch-hy+1,-w/2+whole,y0+(hy-1)*k,w,(ch-hy+1)*k);
 const px=-w/2+lc*k+whole,py=y0+hy*k;g.save();g.translate(px+(m.dx||0)*(quad?.6:.5),py+(m.dy||0)*(quad?.3:.5));g.rotate(m.a*(quad?.8:1));g.drawImage(c,0,0,cw,hy+4,-lc*k,-hy*k,w,(hy+4)*k);g.restore()}
// Horses walk in four beats: each leg column (hind-outer, hind-inner, front-inner, front-outer) swings on its own quarter of the cycle.
function legCuts(c){if(c._cuts)return c._cuts;let cuts=[.3,.5,.7];try{const h=c.height,w=c.width,lf=.31*(c.bf||1),y0=Math.floor(h*(1-lf*.45)),d=c.getContext('2d').getImageData(0,y0,w,h-y0).data;const col=new Float32Array(w);let tot=0;
  for(let y=0;y<h-y0;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>110){col[x]++;tot++}if(tot>50){const q=[.25,.5,.75],r=[];let acc=0,k=0;for(let x=0;x<w&&k<3;x++){acc+=col[x];while(k<3&&acc>=tot*q[k]){r.push(x/w);k++}}if(r.length===3)cuts=r}}catch(_){}c._cuts=cuts;return cuts}
function horseWalk(g,c,w,H,y0,back,ph,gfx){const k=H/c.height,cw=c.width,ch=c.height,lf=.31*(c.bf||1),hy=Math.round(ch*(1-lf)),Lh=ch-hy,cu=legCuts(c).map(v=>Math.round(v*cw)),xs=[0,cu[0],cu[1],cu[2],cw];
 const PH=[0,Math.PI,Math.PI*1.5,Math.PI*.5],rise=(.5+.5*Math.cos(ph*2))*.6;
 g.drawImage(c,0,0,cw,hy+1,-w/2,y0-rise,w,(hy+1)*k);
 const N=gfx?9:6,A=.17*Lh,Lift=.15*Lh;
 for(let i=0;i<N;i++){const sy=hy+Lh*i/N,sh=Lh/N+1,dm=(i+.5)/N,r=rise*(1-dm);
  for(let b=0;b<4;b++){const p=ph+PH[b],sx=xs[b],sw=xs[b+1]-xs[b];if(sw<=0)continue;let ox=Math.sin(p)*A*dm,oy=-Math.max(0,Math.cos(p))*Lift*dm*dm;if(back){oy=-Math.max(0,Math.sin(p))*Lift*1.3*dm;ox*=.25}
   g.drawImage(c,sx,sy,sw,sh,-w/2+(sx+ox)*k,y0+(sy+oy)*k-r,sw*k,sh*k)}}}
// Pose frames: painted wind-up and strike poses, drawn at the base painting's scale and foot position.
function workKind(u){const t=u.task;if(!t)return null;if(t.k==='build'||t.k==='repair')return 'build';if(t.k==='field')return 'farm';if(t.k==='hunt')return 'farm';if(t.k==='gather'){const r=t.rt;return r==='wood'?'chop':r==='gold'||r==='stone'?'mine':'farm'}return null}
function poseFrame(u,st,tg){if(SETS.gfx===0)return null;const [bn]=artPick(unitArtName(u));if(!bn)return null;let key=null,k2=0;
 if(st==='work'&&tg==='mon'){const ph=((u.an||0)/6.2832)%1;key=ph>.12&&ph<.88?'heal1':null}
 else if(st==='work'&&tg==='vil'){const wk=workKind(u);if(!wk)return null;const ph=((u.an||0)/6.2832)%1;key=ph<.22?null:ph<.58?wk+'1':ph<.8?wk+'2':null;k2=ph}
 else if(st==='atk'||(u.task&&u.task.k==='atk'&&!u.mv)){const rate=uRate(u)||1.5,cd=u.cd||0,rng=uRng(u)>1.5;if(u.swing>0)key=rng?null:'atk2';else if(cd>0&&cd<Math.min(.55,rate*.4))key=rng?'draw':'atk1'}
 if(!key)return null;const fn=bn+'__'+key;if(!ARTS.has(fn))return null;const fc=artSprite([fn],u.o);if(!fc)return null;const m=(typeof FRAMEMETA!=='undefined'&&FRAMEMETA[fn])||[0,0];return {c:fc,dx:m[0],dy:m[1]}}
function stepPhase(o,H,quad){if(o._wx!=null){const mx=o.x-o._wx,my=o.y-o._wy,dpx=Math.hypot((mx-my)*HW,(mx+my)*HH);if(dpx<40)o._wp=(o._wp||0)+dpx/(H*(quad?1.25:1.05))*6.2832}o._wx=o.x;o._wy=o.y;return o._wp||0}

const BIGSHIP={carrier:1,destroyer:1,dreadnought:1,ironclad:1,shipline:1,carrack:1};
/* aircraft fly well above the treetops (a tree is about 80 high) */
const AIRALT={jet:98,fighter:92,bomber:94,transport:90,biplane:82,heli:66};const airAlt=u=>u&&u.air?(AIRALT[u.type]||88)*(u.alt==null?1:u.alt):0;
function artUnit(g,u,st,p){if(!artOn())return false;
 // which way is the unit heading on screen? remember it between frames
 if(u._ax!=null){const mx=u.x-u._ax,my=u.y-u._ay;if(Math.abs(mx)+Math.abs(my)>.002){const sx=(mx-my),sy=(mx+my);u._sf=sx<-.001?-1:sx>.001?1:(u._sf||1);u._sb=sy<-.001}}u._ax=u.x;u._ay=u.y;
 if(st==='atk'||st==='work'){u._sf=u.face<0?-1:1;u._sb=st==='work'&&!!u._wb}
 const nm=unitArtName(u);const back=u._sb&&st!=='atk';let c=back?artSprite(nm.map(n=>n+'_b'),u.o):null;if(!c)c=artSprite(nm,u.o);if(!c)return false;
 const d=ud(u),tg=d.tag;let H=(ART_H[tg]||31)*(d.hero?1.12:1)*(u.type==='king'?1.08:1);if(u.type==='gatling')H*=.8;if(u.type==='mgun')H*=.7;if(u.type==='armcar')H*=.85;if(u.type==='tank'||u.type==='mtank'||u.type==='mbt'||u.type==='rocket')H*=1.1;if(tg==='shp')H*=u.type==='fishboat'?.7:u.type==='shipline'?1.5:u.type==='dreadnought'?1.7:u.type==='biplane'?.85:u.type==='fighter'?.85:u.type==='jet'?.9:u.type==='heli'?.95:u.type==='destroyer'?1.6:u.type==='carrier'?1.75:u.type==='bomber'?1.05:u.type==='transport'?1.1:u.type==='submarine'?.8:u.type==='ironclad'?1.25:u.type==='carrack'?1.3:u.type==='galley'||u.type==='cog'?1.05:1;
 if(BIGSHIP[u.type])p=[p[0],p[1]+H*.2];
 H/=c.bf||1;const w=c.width*H/c.height,t=performance.now()/1000;let dx=0,tilt=0,bob=0;
 if(st==='atk'){const k=clamp((u.swing||0)/.3,0,1);dx=k*2.2;tilt=k*.06}
 else if(st==='work'){const k=Math.max(0,Math.sin(u.an));tilt=k*.07}
 if(tg==='shp'){bob=Math.sin(t*1.4+u.id)*.7;tilt=Math.sin(t*1.1+u.id)*.025}
 if(d.air){const al=u.alt==null?1:u.alt;bob=airAlt(u)+Math.sin(t*1.7+u.id)*1.6*al;tilt=Math.sin(t*.9+u.id)*.03*al;g.save();g.globalAlpha=.26;g.fillStyle='#000';g.beginPath();g.ellipse(p[0],p[1],H*.5,H*.14,0,0,7);g.fill();g.restore()}
 if(tg==='shp'&&!d.air&&SETS.gfx>0){if(u._sx2!=null){const mx=u.x-u._sx2,my=u.y-u._sy2;if(Math.abs(mx)+Math.abs(my)>.0005){u._wk=Math.min(1,(u._wk||0)+.08);u._wd=[(mx-my)*HW,(mx+my)*HH]}else u._wk=Math.max(0,(u._wk||0)-.03)}u._sx2=u.x;u._sy2=u.y;
  if(u._wk>0&&u._wd){const L=Math.hypot(u._wd[0],u._wd[1])||1,dx=-u._wd[0]/L,dy=-u._wd[1]/L,nx=-dy,ny=dx,sz=H*.55;g.save();g.globalAlpha=.55*u._wk;g.strokeStyle='#f4fbff';g.lineCap='round';
   for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1,d=sz*(.3+ph*1.2),sp=sz*(.18+ph*.5);g.lineWidth=2.2*(1-ph);g.globalAlpha=.6*u._wk*(1-ph);g.beginPath();g.moveTo(p[0]+dx*d+nx*sp,p[1]+dy*d*.6+ny*sp*.5);g.lineTo(p[0]+dx*(d-sz*.15),p[1]+dy*(d-sz*.15)*.6);g.lineTo(p[0]+dx*d-nx*sp,p[1]+dy*d*.6-ny*sp*.5);g.stroke()}
   g.fillStyle='rgba(245,252,255,.5)';g.globalAlpha=.6*u._wk;g.beginPath();g.ellipse(p[0]+dx*sz*.3,p[1]+dy*sz*.18,sz*.22,sz*.08,0,0,7);g.fill();g.restore()}}
 const f=(u._sf||1)<0?-1:1,legs=tg!=='shp'&&tg!=='sie'&&tg!=='trd'&&!(d.hero&&tg==='cav'&&heroEra(u)>=3),ph=legs?stepPhase(u,H*(c.bf||1),tg==='cav'||tg==='ani'):0,walking=legs&&st==='walk'&&SETS.gfx>0;if(walking)tilt=.03;const acting=legs&&!walking&&SETS.gfx>0&&(st==='atk'||st==='work');const pf=!walking&&legs&&!back?poseFrame(u,st,tg):null;const hasPose=pf||(!walking&&legs&&(()=>{const [bn]=artPick(unitArtName(u));if(!bn||back)return false;const wk=tg==='vil'&&st==='work'?workKind(u):null;return wk?ARTS.has(bn+'__'+wk+'1'):tg==='mon'?ARTS.has(bn+'__heal1'):ARTS.has(bn+'__atk1')||ARTS.has(bn+'__draw')})());let amode='strike',aph=0;if(acting){dx=0;tilt=0;if(st==='atk'){aph=1-clamp((u.swing||0)/.3,0,1);amode=ud(u).rng>1.5&&tg!=='cav'?'shoot':'melee'}else{aph=((u.an||0)/6.2832)%1;amode=tg==='mon'||u.ct==='food'?'gentle':'strike'}}g.save();g.translate(p[0]+dx*f,p[1]-bob);if(tilt)g.rotate(tilt*f);g.scale(f,1);if(walking)walkDraw(g,c,w,H,-H*.97,tg==='cav'||tg==='ani',back,ph,SETS.gfx>1);else if(pf){const k=H/c.height;g.drawImage(mipOf(pf.c,pf.c.height*k*cam.z*DPR),-w/2+pf.dx*k,-H*.97+pf.dy*k,pf.c.width*k,pf.c.height*k)}else if(acting&&!hasPose)actDraw(g,c,w,H,-H*.97,tg==='cav',amode,aph);else g.drawImage(mipOf(c,H*cam.z*DPR),-w/2,-H*(tg==='shp'?.78:.97),w,H);g.restore();
 if(walking){const st2=Math.floor(ph/Math.PI);if(u._st!==st2){u._st=st2;if(tg==='cav'||Math.random()<.6)pfx(p[0]+(Math.random()-.5)*w*.4,p[1]-1,'dust',tg==='cav'?2:1)}}
 if(acting&&st==='work'&&amode==='strike'){const hit=aph>.6&&aph<.75;if(hit&&!u._hit){u._hit=1;const fx2=p[0]+f*w*.38,fy=p[1]-H*.18;const kd=u.ct==='wood'?'chip':u.ct==='gold'?'spark':u.ct==='stone'?'stone':'build';pfx(fx2,fy,kd,kd==='spark'?6:4)}else if(!hit)u._hit=0}
 if(S.t-(u.dmgT||-9)<.12&&!u.dead){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.translate(p[0],p[1]);g.scale(f,1);g.drawImage(c,-w/2,-H*.97,w,H);g.restore()}
 if(u.carry>0&&u.ct&&tg==='vil'&&!back){const cc={wood:'#8a5c32',gold:'#f0c43c',stone:'#a9a9a9',food:'#c23a3a'}[u.ct]||'#aaa';g.fillStyle='#a88a5c';g.beginPath();g.ellipse(p[0]-f*3.5,p[1]-H*.55,2.6,3.2,0,0,7);g.fill();g.fillStyle=cc;g.beginPath();g.ellipse(p[0]-f*3.5,p[1]-H*.68,2.2,1.4,0,0,7);g.fill()}
 return true}
function artAnimal(g,a,p){if(!artOn())return false;
 // a carcass: painted lying-down animal; it shrinks a little as it is butchered
 if(a.carc){const k=artSprite(['a_'+a.type+'_carc'],-1);if(!k)return false;const f0=a.food0||(a.food0=Math.max(a.food,1)),left=Math.max(.55,Math.min(1,a.food/f0)),w=(ART_AH[a.type]||16)*1.75*(.85+.15*left),h=k.height*w/k.width,f=a._sf2||(a.face?-1:1);
  g.save();g.translate(p[0],p[1]);g.scale(f,1);g.drawImage(k,-w/2,-h*.8,w,h);g.restore();return true}
 const c=artSprite(['a_'+a.type],-1);if(!c)return false;const H=(ART_AH[a.type]||16)/(c.bf||1),w=c.width*H/c.height,t=performance.now()/1000;const bob=0;
 // facing and walking come from how the animal actually moves on screen
 const now=performance.now();if(a._lx!=null){const mx=a.x-a._lx,my=a.y-a._ly,sx=mx-my;if(Math.abs(mx)+Math.abs(my)>.0004){a._mvT=now;if(Math.abs(sx)>.0003)a._sf2=sx<0?-1:1}}a._lx=a.x;a._ly=a.y;const moving=now-(a._mvT||0)<250;const f=a._sf2||(a.face?-1:1);
 const ph=stepPhase(a,H*(c.bf||1)*.8,true);g.save();g.translate(p[0],p[1]-bob);g.scale(f,1);if(moving&&SETS.gfx>0)walkDraw(g,c,w,H,-H*.97,true,false,ph,SETS.gfx>1);else g.drawImage(c,-w/2,-H*.97,w,H);g.restore();return true}
// Painted portraits for the selection panel: head and shoulders for people, the whole painting for buildings.
const PORT=new Map();
function artPortrait(kind,type,o){if(!artOn()||!P[o])return null;const key=kind+type+'|'+o;if(PORT.has(key))return PORT.get(key);
 let c=null,sx=0,sy=0,sw=0,sh=0;
 if(kind==='u'){c=artSprite(unitArtName({type,o}),o);if(!c)return null;const bodyTop=c.height*(1-(c.bf||1)),bh=c.height-bodyTop,s=Math.min(c.width,bh*(U[type]&&U[type].tag==='cav'?.62:.5));
  let cx=c.width/2;try{const d=c.getContext('2d').getImageData(0,Math.round(bodyTop),c.width,Math.round(s*.35)).data;let n=0,t=0;for(let y=0;y<Math.round(s*.35);y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>120){t+=x;n++}if(n)cx=t/n}catch(_){}
  sx=clamp(cx-s/2,0,c.width-s);sy=Math.max(0,bodyTop-s*.06);sw=sh=s}
 else{const d=B[type];if(!d||d.wall||d.flat||d.road)return null;const [n,im]=artPick([eraOf(o)?'b_'+type+'_'+eraOf(o):'','b_'+type+'_'+P[o].civ,'b_'+type+'_'+P[o].style,'b_'+type]);if(!n||!im)return null;c=recolor(im,PCOL[o]);const s=Math.max(c.width,c.height);sx=(c.width-s)/2;sy=(c.height-s)/2;sw=sh=s}
 const q=document.createElement('canvas');q.width=q.height=112;const g=q.getContext('2d');const gr=g.createRadialGradient(56,46,8,56,56,80);gr.addColorStop(0,'#5a4a34');gr.addColorStop(1,'#1e1710');g.fillStyle=gr;g.fillRect(0,0,112,112);
 g.drawImage(c,sx,sy,sw,sh,kind==='u'?0:6,kind==='u'?4:6,kind==='u'?112:100,kind==='u'?112:100);const url=q.toDataURL('image/webp',.85);PORT.set(key,url);return url}
const portU=(t,o)=>artPortrait('u',t,o)||ICON['u_'+t],portB=(t,o)=>artPortrait('b',t,o)||ICON['b_'+t];

// Small world particles: footstep dust, wood chips, stone chips, gold sparks, building dust.
const PFX=[];
function pfx(x,y,kind,n){if(SETS.gfx===0||PFX.length>260)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI-(kind==='dust'?0:Math.PI);const sp=kind==='dust'?6+Math.random()*6:20+Math.random()*30;
 PFX.push({x,y,vx:Math.cos(a)*sp*(kind==='dust'?1.4:1),vy:kind==='dust'?-2-Math.random()*3:-25-Math.random()*25,kind,t:0,life:kind==='dust'?.7+Math.random()*.4:kind==='spark'?.35+Math.random()*.2:.6+Math.random()*.3,r:kind==='dust'?2+Math.random()*2:.8+Math.random()*1.1,rot:Math.random()*6})}}
const PFXC={chip:['#9a6a3a','#c8995a','#7a4e26'],stone:['#9a958a','#6e6a62','#c4beb2'],spark:['#fff2a0','#ffc840','#ffe070'],build:['#b89a70','#8a7050']};
function PFXDRAW(dt){if(!PFX.length)return;for(let i=PFX.length-1;i>=0;i--){const q=PFX[i];q.t+=dt;if(q.t>q.life){PFX.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.kind!=='dust')q.vy+=110*dt;else{q.vx*=.96;q.r+=dt*5}
 const k=q.t/q.life;if(q.kind==='dust'){ctx.globalAlpha=(1-k)*.32;ctx.fillStyle='#b8a888';ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()}
 else if(q.kind==='spark'){ctx.globalAlpha=1-k;ctx.fillStyle=PFXC.spark[i%3];ctx.fillRect(q.x-.6,q.y-.6,1.3,1.3)}
 else{ctx.globalAlpha=Math.min(1,(1-k)*2);ctx.fillStyle=(PFXC[q.kind]||PFXC.chip)[i%3];ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.rot+q.t*9);ctx.fillRect(-q.r,-q.r*.5,q.r*2,q.r);ctx.restore()}}ctx.globalAlpha=1}
// Arrows that land stay stuck in the ground for a while.
const STUCK=[];
function stickArrow(x,y,a){if(STUCK.length>140)STUCK.shift();STUCK.push({x,y,a,t:performance.now()/1000})}
function STUCKDRAW(cull){const now=performance.now()/1000;for(let i=STUCK.length-1;i>=0;i--){const s=STUCK[i],age=now-s.t;if(age>9){STUCK.splice(i,1);continue}if(!cull(s.x,s.y,20))continue;ctx.globalAlpha=Math.min(1,(9-age)/2);
 const dx=Math.cos(s.a)*6,dy=Math.sin(s.a)*6;ctx.strokeStyle='#5a3e22';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-dx,s.y-dy-2);ctx.stroke();ctx.fillStyle='#e8e0cc';ctx.fillRect(s.x-dx-1,s.y-dy-3,2,1.6)}ctx.globalAlpha=1}
// Painted nature: trees, gold, stone, iron and berry bushes swap in for the drawn versions once their paintings load.
const ENVSWAP={tree:[0,1,2,3,4,5].map(v=>['e_tree_'+v,v]),palm:[[ 'e_palm_0',6],['e_palm_1',7],['e_palm_0',8]],snow:[['e_snowtree_0',9],['e_snowtree_1',10],['e_snowtree_0',11]]};
function envFit(im,w,h,baseY,cx,maxH,maxW){const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');const sc=Math.min(maxH*3/im.height,maxW*3/im.width);const dw=im.width*sc,dh=im.height*sc;
 g.fillStyle='rgba(8,18,0,.28)';g.beginPath();g.ellipse(cx*3,baseY*3,dw*.32,dw*.09,0,0,7);g.fill();g.drawImage(im,cx*3-dw/2,baseY*3-dh*.97,dw,dh);c.w=w;c.h=h;c.envArt=1;return c}
let envDone=0;
function envArtTick(){if(envDone||!artOn()||typeof treeV==='undefined'||!treeV.length)return;let pend=0,any=0;const get=n=>{if(!ARTS.has(n))return null;const im=artImg(n);if(!im){pend++;return null}return im};
 for(const list of Object.values(ENVSWAP))for(const [n,ix] of list){const im=get(n);if(im&&!(treeV[ix]&&treeV[ix].envArt)){treeV[ix]=envFit(im,44,56,51,24,54,44);any=1}}
 for(const [t,n,mh,mw] of [[2,'e_gold',26,34],[3,'e_stone',26,34],[4,'e_berry',25,30],[6,'e_iron',26,34]]){const im=get(n);if(im&&resV[t]&&!(resV[t][0]&&resV[t][0].envArt)){for(let v=0;v<3;v++)resV[t][v]=envFit(im,34,30,25,17,mh*(1-v*.08),mw);any=1}}
 if(any&&typeof makeSway==='function')makeSway();if(!pend)envDone=1}
setInterval(()=>{try{envArtTick()}catch(e){}},1500);
// Painted ground textures add fine detail to the ground's own colours.
const GTEX={};
function gtexLoad(){let nw=0;for(const k of ['grass','dirt','sand','snow']){const n='t_'+k;if(GTEX[k]||!ARTS.has(n))continue;const im=artImg(n);if(!im)continue;const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');g.drawImage(im,0,0,256,256);const d=g.getImageData(0,0,256,256).data;const L=new Float32Array(65536);let m=0;for(let i=0;i<65536;i++){const v=d[i*4]*.3+d[i*4+1]*.55+d[i*4+2]*.15;L[i]=v;m+=v}m/=65536;for(let i=0;i<65536;i++)L[i]=clamp(L[i]/m,.55,1.45);GTEX[k]=L;nw=1}if(nw&&typeof S!=='undefined'&&S&&S.seed!=null&&typeof renderGround==='function')renderGround(S.seed)}
setInterval(()=>{try{if(typeof ARTS!=='undefined')gtexLoad()}catch(e){}},1500);
function gtexAt(k,wx,wy){const L=GTEX[k];if(!L)return 1;const x=((wx*42)|0)&255,y=((wy*42)|0)&255;return L[y*256+x]}
/* ---------- icons ---------- */
const ICON={};
function iconCanvas(f,bg){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');if(bg){const gr=g.createRadialGradient(28,24,4,32,32,34);gr.addColorStop(0,bg[0]);gr.addColorStop(1,bg[1]);g.fillStyle=gr;rr(g,1,1,62,62,10);g.fill()}f(g);return c.toDataURL()}
function sym(g,k,cx,cy,s,c){g.save();g.translate(cx,cy);g.scale(s,s);g.strokeStyle=c;g.fillStyle=c;g.lineWidth=2.4;g.lineCap='round';g.lineJoin='round';
 switch(k){case 'sword':g.beginPath();g.moveTo(-8,8);g.lineTo(8,-8);g.stroke();g.beginPath();g.moveTo(-9,3);g.lineTo(-3,9);g.stroke();break;
 case 'arrow':g.beginPath();g.moveTo(-9,9);g.lineTo(8,-8);g.stroke();g.beginPath();g.moveTo(9,-9);g.lineTo(2,-8);g.lineTo(8,-2);g.fill();g.beginPath();g.moveTo(-9,9);g.lineTo(-9,4);g.moveTo(-9,9);g.lineTo(-4,9);g.stroke();break;
 case 'shield':g.beginPath();g.moveTo(0,-10);g.lineTo(9,-6);g.quadraticCurveTo(8,6,0,11);g.quadraticCurveTo(-8,6,-9,-6);g.closePath();g.fill();g.fillStyle='#00000055';g.fillRect(-1,-8,2,16);break;
 case 'axe':g.beginPath();g.moveTo(-7,9);g.lineTo(5,-6);g.stroke();g.beginPath();g.moveTo(2,-9);g.quadraticCurveTo(11,-8,9,1);g.lineTo(3,-4);g.fill();break;
 case 'pickg':case 'picks':g.beginPath();g.moveTo(-7,9);g.lineTo(3,-3);g.stroke();g.beginPath();g.moveTo(-6,-6);g.quadraticCurveTo(3,-11,10,-2);g.stroke();g.fillStyle=k==='pickg'?'#f0c43c':'#b8b8b8';g.beginPath();g.arc(-5,6,4,0,7);g.fill();break;
 case 'wheat':for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*4,10);g.lineTo(i*4+i*2,-2);g.stroke();for(let k=0;k<3;k++){g.beginPath();g.ellipse(i*4+i*2+(i?i:0),-4-k*3.5,1.8,2.8,0,0,7);g.fill()}}break;
 case 'wheel':g.beginPath();g.arc(0,0,9,0,7);g.stroke();for(let a=0;a<3;a++){g.beginPath();g.moveTo(Math.cos(a)*9,Math.sin(a)*9);g.lineTo(-Math.cos(a)*9,-Math.sin(a)*9);g.stroke()}break;
 case 'brick':for(let r=0;r<3;r++)for(let k=0;k<2;k++){g.fillRect(-10+k*10+(r%2?5:0)-(r%2&&k?10:0),-9+r*6.5,8.5,5)}break;
 case 'crown':g.beginPath();g.moveTo(-10,6);g.lineTo(-10,-5);g.lineTo(-5,0);g.lineTo(0,-8);g.lineTo(5,0);g.lineTo(10,-5);g.lineTo(10,6);g.closePath();g.fill();g.fillRect(-10,7,20,3);break;
 case 'bell':g.beginPath();g.moveTo(-8,6);g.quadraticCurveTo(-7,-9,0,-9);g.quadraticCurveTo(7,-9,8,6);g.closePath();g.fill();g.beginPath();g.arc(0,8,2.4,0,7);g.fill();g.fillRect(-10,5,20,2.5);break;
 case 'stop':rr(g,-8,-8,16,16,2);g.fill();break;
 case 'x':g.beginPath();g.moveTo(-8,-8);g.lineTo(8,8);g.moveTo(8,-8);g.lineTo(-8,8);g.stroke();break;
 case 'check':g.beginPath();g.moveTo(-9,0);g.lineTo(-3,7);g.lineTo(9,-7);g.stroke();break;
 case 'box':g.setLineDash([4,3]);g.strokeRect(-10,-8,20,16);g.setLineDash([]);g.beginPath();g.moveTo(6,4);g.lineTo(12,12);g.stroke();break;
 case 'trash':g.fillRect(-7,-5,14,15);g.fillRect(-9,-8,18,2.5);g.fillRect(-3,-11,6,3);break;
 case 'pop':g.beginPath();g.arc(0,-5,4.5,0,7);g.fill();g.beginPath();g.moveTo(-8,10);g.quadraticCurveTo(-8,0,0,0);g.quadraticCurveTo(8,0,8,10);g.fill();break}
 g.restore()}
function makeIcons(sk){
 for(const t in U)ICON['u_'+t]=iconCanvas(g=>{const tg=U[t].tag;g.save();g.translate(32,tg==='cav'?54:tg==='sie'||tg==='trd'?50:tg==='shp'?48:tg==='ani'?44:56);const s=tg==='cav'?1.75:tg==='sie'?1.6:tg==='trd'?1.25:tg==='shp'?(t==='galley'?1.1:1.5):tg==='ani'?2.6:2.3;g.scale(s,s);if(tg==='ani')drawAnimal(g,'sheep',1,0,0,0);else drawUnit(g,t,0,1,0,'idle',null,true);g.restore()},isHero(t)?['#8a6a2e','#3a2a10']:U[t].uu?['#6a3a5a','#2a1020']:['#6a4b2e','#2a1b10']);
 for(const t in B)ICON['b_'+t]=iconCanvas(g=>{if(t==='field'){drawFarmAt(g,8,10,48,44,1,0,true);return}if(t==='road'){const sp=roadSprite(5);g.drawImage(sp,4,14,56,28);return}if(t==='rail'){const sp=railSprite(10);g.drawImage(sp,4,14,56,28);return}const c=(B[t].gate&&gateSprite({type:t,o:0,open:0}))||bSprite(t,sk,0);const w=c.width/c.sc,h=c.height/c.sc;const s=Math.min(58/w,58/h);g.drawImage(c,32-w*s/2,32-h*s/2+2,w*s,h*s)},['#5a7a3a','#2b3d1c']);
 for(const t in TECH){const tc=TECH[t];ICON['t_'+t]=iconCanvas(g=>{if(tc.up){sym(g,'crown',32,30,1.6,'#f2cf6a');g.fillStyle='#f6ecd5';g.font='900 15px Cinzel,serif';g.textAlign='center';g.fillText(['II','III','IV','V','VI','VII','VIII','IX','X'][tc.up-1],32,56);return}sym(g,tc.ic,32,32,1.7,'#f6ecd5');if(tc.upg){g.fillStyle='#ffd34a';g.beginPath();g.moveTo(50,10);g.lineTo(58,22);g.lineTo(42,22);g.fill();g.fillRect(47,22,6,8)}},tc.upg?['#3a6a3a','#1a3a1a']:tc.up?['#7a3a2a','#3a1a12']:['#3d5a7a','#1a2a3d'])}
 ICON.food=iconCanvas(g=>{for(const [x,y] of [[24,36],[38,34],[31,24],[30,42]]){g.fillStyle='#b8283a';g.beginPath();g.arc(x,y,9,0,7);g.fill();g.fillStyle='#ff6b6b';g.beginPath();g.arc(x-3,y-3,3,0,7);g.fill()}g.fillStyle='#3f8436';g.beginPath();g.ellipse(34,14,8,4,-.5,0,7);g.fill()});
 ICON.wood=iconCanvas(g=>{for(const [x,y] of [[14,42],[30,42],[22,28],[46,42],[38,28]]){g.fillStyle='#7a5230';g.fillRect(x-10,y-7,12,14);g.fillStyle='#e2bd86';g.beginPath();g.arc(x+2,y,7,0,7);g.fill();g.strokeStyle='#9b7448';g.lineWidth=1.5;g.beginPath();g.arc(x+2,y,3.5,0,7);g.stroke()}});
 ICON.gold=iconCanvas(g=>{for(const [x,y,s] of [[22,40,12],[42,42,11],[32,26,12]]){g.fillStyle='#a87a10';g.beginPath();g.moveTo(x-s,y+s*.5);g.lineTo(x-s*.4,y-s*.6);g.lineTo(x+s*.6,y-s*.5);g.lineTo(x+s,y+s*.4);g.closePath();g.fill();g.fillStyle='#f2c63e';g.beginPath();g.moveTo(x-s*.7,y+s*.2);g.lineTo(x-s*.3,y-s*.5);g.lineTo(x+s*.5,y-s*.4);g.lineTo(x+s*.6,y+s*.1);g.closePath();g.fill();g.fillStyle='#fff3b0';g.fillRect(x-s*.2,y-s*.4,s*.4,s*.2)}});
 ICON.stone=iconCanvas(g=>{for(const [x,y,s] of [[22,40,13],[43,41,11],[32,25,12]]){g.fillStyle='#6d6a64';g.beginPath();g.moveTo(x-s,y+s*.5);g.lineTo(x-s*.6,y-s*.6);g.lineTo(x+s*.6,y-s*.6);g.lineTo(x+s,y+s*.5);g.closePath();g.fill();g.fillStyle='#b3afa8';g.beginPath();g.moveTo(x-s*.7,y+s*.2);g.lineTo(x-s*.4,y-s*.5);g.lineTo(x+s*.5,y-s*.5);g.lineTo(x+s*.6,y+s*.1);g.closePath();g.fill()}});
 ICON.pop=iconCanvas(g=>sym(g,'pop',32,34,2,'#e8dcc0'));
 ICON.army=iconCanvas(g=>sym(g,'sword',32,32,1.7,'#f6ecd5'));ICON.box=iconCanvas(g=>sym(g,'box',32,32,1.5,'#f6ecd5'));
 ICON.bell=iconCanvas(g=>sym(g,'bell',32,32,1.6,'#f2cf6a'),['#7a5a2a','#3a2a12']);ICON.clear=iconCanvas(g=>sym(g,'check',32,32,1.6,'#bff0a8'),['#3e5a26','#1e2e12']);
 ICON.stop=iconCanvas(g=>sym(g,'stop',32,32,1.4,'#f6ecd5'),['#5a4a3a','#2a2016']);ICON.del=iconCanvas(g=>sym(g,'trash',32,32,1.5,'#ffd0c4'),['#7a2a20','#3a120c']);
 ICON.ok=iconCanvas(g=>sym(g,'check',32,32,1.7,'#e8ffd8'));ICON.no=iconCanvas(g=>sym(g,'x',32,32,1.5,'#ffe0d8'));
 for(const f of ['loose','line','box','wedge'])ICON['form_'+f]=iconCanvas(g=>{const pts=f==='loose'?[[18,20],[34,16],[46,26],[24,34],[40,40],[20,48],[44,50]]:f==='line'?[[12,24],[22,24],[32,24],[42,24],[52,24],[12,38],[22,38],[32,38],[42,38],[52,38]]:f==='box'?[[20,18],[32,18],[44,18],[20,32],[32,32],[44,32],[20,46],[32,46],[44,46]]:[[32,14],[25,26],[39,26],[18,38],[32,38],[46,38],[11,50],[25,50],[39,50],[53,50]];
  pts.forEach(([x,y],i)=>{g.fillStyle=(f==='loose'?i%2:y>30)?'#9fd0ff':'#f6ecd5';g.beginPath();g.arc(x,y,4,0,7);g.fill()});g.fillStyle='#ffd34a';g.beginPath();g.moveTo(32,4);g.lineTo(27,10);g.lineTo(37,10);g.fill()},['#3a4a5a','#1a2430']);
 ICON.lock=iconCanvas(g=>{g.strokeStyle='#e8dcc0';g.lineWidth=5;g.beginPath();g.arc(32,26,10,Math.PI,0);g.stroke();g.fillStyle='#e8c15a';g.fillRect(18,26,28,22);g.fillStyle='#3a2a1a';g.beginPath();g.arc(32,35,3.5,0,7);g.fill();g.fillRect(30.5,36,3,7)},['#4a3a2a','#20160c']);
 ICON.repair=iconCanvas(g=>{g.save();g.translate(32,32);g.rotate(-.7);g.fillStyle='#8a5a30';g.fillRect(-3,-4,6,26);g.fillStyle='#c8ccd4';g.fillRect(-11,-14,22,10);g.restore();g.fillStyle='#7fe06a';g.beginPath();g.arc(47,46,7,0,7);g.fill();g.fillStyle='#fff';g.fillRect(43.5,45,7,2);g.fillRect(46,42.5,2,7)},['#3a4a2a','#1a2410']);
 ICON.patrol=iconCanvas(g=>{g.strokeStyle='#f6ecd5';g.fillStyle='#f6ecd5';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(16,24);g.lineTo(44,24);g.stroke();g.beginPath();g.moveTo(48,24);g.lineTo(39,17);g.lineTo(39,31);g.fill();g.strokeStyle='#ffd34a';g.fillStyle='#ffd34a';g.beginPath();g.moveTo(48,42);g.lineTo(20,42);g.stroke();g.beginPath();g.moveTo(16,42);g.lineTo(25,35);g.lineTo(25,49);g.fill();g.fillStyle='#e8dcc0';g.beginPath();g.arc(32,33,3,0,7);g.fill()},['#5a4a2a','#2a1e0c']);
 ICON.amove=iconCanvas(g=>{sym(g,'sword',26,34,1.2,'#f6ecd5');sym(g,'arrow',40,26,1,'#ffb0a0')},['#6a3a2a','#2a120c']);ICON.gar=iconCanvas(g=>{g.fillStyle='#e8dcc0';g.fillRect(18,22,28,26);g.fillRect(16,16,6,8);g.fillRect(29,16,6,8);g.fillRect(42,16,6,8);g.fillStyle='#3a2a1a';g.fillRect(28,34,8,14)},['#4a5a6a','#1a2a36']);
 ICON.unload=iconCanvas(g=>{g.fillStyle='#e8dcc0';g.fillRect(14,24,22,22);g.strokeStyle='#bff0a8';g.lineWidth=3.5;g.beginPath();g.moveTo(30,36);g.lineTo(52,36);g.moveTo(44,28);g.lineTo(52,36);g.lineTo(44,44);g.stroke()},['#3e5a26','#1e2e12']);
 ICON.st_agg=iconCanvas(g=>sym(g,'sword',32,32,1.6,'#ffcfb8'),['#7a3a2a','#3a1a12']);ICON.st_def=iconCanvas(g=>sym(g,'shield',32,32,1.5,'#cfe0ff'),['#3a5a7a','#1a2a3d']);ICON.st_hold=iconCanvas(g=>sym(g,'stop',32,32,1.3,'#f6ecd5'),['#5a5a3a','#2a2a16']);ICON.st_pas=iconCanvas(g=>sym(g,'x',32,32,1.3,'#d8d8d8'),['#4a4a4a','#1e1e1e']);
 ICON.batch=iconCanvas(g=>{g.fillStyle='#f6ecd5';g.font='900 26px Cinzel,serif';g.textAlign='center';g.fillText('×5',32,42)},['#5a4a2a','#2a2010']);ICON.batch1=iconCanvas(g=>{g.fillStyle='#f6ecd5';g.font='900 26px Cinzel,serif';g.textAlign='center';g.fillText('×1',32,42)},['#4a3a2a','#2a2010']);
 ICON.trade=iconCanvas(g=>sym(g,'wheel',32,32,1.5,'#f2cf6a'),['#6a5a2a','#2a2010']);
 for(const r of ['food','wood','stone']){ICON['buy_'+r]=ICON[r];ICON['sell_'+r]=ICON[r]}ICON.hero=ICON.u_h_english;}

/* ---------- camera & input ---------- */
// Automatic detail: the game times its own frames and lowers the drawing resolution when the device cannot keep up
// (under ~33 frames a second), raising it again when there is room. A level that proved too much is not retried for
// 3 minutes (no flip-flopping), and the settled level is remembered for this device.
let rScale=1,emaF=16,slowT=0,fastT=0,rsClock=0,rsUpAt=-99,rsHold=0,hitchN=0;
try{const v=+localStorage.getItem('boc-rs');if(v>=.4&&v<=1)rScale=v}catch(e){}
function rsSave(){try{localStorage.setItem('boc-rs',rScale.toFixed(2))}catch(e){}}
function fullDPR(){return Math.min(typeof SETS!=='undefined'?[1,1.5,2][SETS.gfx]:2,window.devicePixelRatio||1)}
function adaptRes(dt){if(!running||paused||document.hidden)return;rsClock+=dt;if(dt>.1)hitchN++;emaF=emaF*.94+dt*1000*.06;const full=fullDPR();
 if(emaF>30){slowT+=dt;fastT=0;if(slowT>1.2&&full*rScale>1.01){if(rsClock-rsUpAt<15)rsHold=rsClock+180;rScale=Math.max(1/full,rScale-.15);slowT=0;emaF=22;rsSave();resize()}}
 else if(emaF<20){fastT+=dt;slowT=0;if(fastT>8&&rScale<1&&rsClock>rsHold){rScale=Math.min(1,rScale+.1);fastT=0;rsUpAt=rsClock;rsSave();resize()}}else{slowT=0;fastT=0}}
function perfText(){const full=fullDPR();return 'Performance: about '+Math.round(1000/Math.max(4,emaF))+' frames a second, detail '+Math.round(Math.max(1,full*rScale)/Math.max(1,full)*100)+'%'+(rsClock>20?', '+(hitchN/(rsClock/60)).toFixed(1)+' stutters a minute':'')+'.'}
function resize(){DPR=Math.max(1,Math.min(typeof SETS!=='undefined'?[1,1.5,2][SETS.gfx]:2,window.devicePixelRatio||1)*rScale);VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);clampCam()}
function clampCam(){cam.z=clamp(cam.z,.4,3.2);const vw=VW/cam.z,vh=VH/cam.z;cam.x=clamp(cam.x,-H*HW-vw*.3,W*HW-vw*.7);cam.y=clamp(cam.y,-vh*.3,(W+H)*HH-vh*.7)}
function centerOn(x,y){const p=PJ(x,y,0);cam.x=p[0]-VW/cam.z/2;cam.y=p[1]-VH/cam.z/2;clampCam()}
const toWorld=(sx,sy)=>{const px=sx/cam.z+cam.x,py=sy/cam.z+cam.y;return{x:(px/HW+py/HH)/2,y:(py/HH-px/HW)/2,px,py}};
const ptrs=new Map();let gest=null,lpTimer=0;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(!S)return;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});clearTimeout(lpTimer);
 if(ptrs.size===1){const mouse=e.pointerType==='mouse';gest={type:'pend',id:e.pointerId,sx:e.clientX,sy:e.clientY,cx:e.clientX,cy:e.clientY,mouse,btn:e.button,shift:e.shiftKey,cam0:{x:cam.x,y:cam.y}};
  if(mouse&&e.button===1)gest.type='pan';
  else if(S.editor&&!(mouse&&e.button===2)){gest.type=edTool==='start'?'pend':'paint';if(gest.type==='paint'){edStroke=new Set();edPaint(toWorld(e.clientX,e.clientY))}}
  else if(placing&&running&&(wallDrag(B[placing.type])||B[placing.type].road)&&!(mouse&&e.button===2)){gest.type='wall';setGhost(toWorld(e.clientX,e.clientY));placing.ax=placing.tx;placing.ay=placing.ty;lastSig='';panelDirty=true}
  if(!mouse&&running&&!placing)lpTimer=setTimeout(()=>{if(gest&&gest.type==='pend'){gest.type='box';if(SETS.vib&&navigator.vibrate)try{navigator.vibrate(12)}catch(_){}}},380)}
 else if(ptrs.size===2){if(gest&&gest.type==='paint')edStroke=null;const [a,b]=[...ptrs.values()];gest={type:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y),z0:cam.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,cam0:{x:cam.x,y:cam.y}}}});
cv.addEventListener('pointermove',e=>{if(!S)return;const p=ptrs.get(e.pointerId);
 if(e.pointerType==='mouse'&&placing&&!p){const w=toWorld(e.clientX,e.clientY);setGhost(w)}
 if(!p)return;p.x=e.clientX;p.y=e.clientY;if(!gest)return;
 if(gest.type==='pinch'&&ptrs.size>=2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;const wx=gest.mx/gest.z0+gest.cam0.x,wy=gest.my/gest.z0+gest.cam0.y;cam.z=clamp(gest.z0*d/Math.max(20,gest.d0),.45,3.2);cam.x=wx-mx/cam.z;cam.y=wy-my/cam.z;clampCam();return}
 if(gest.id!==e.pointerId)return;gest.cx=e.clientX;gest.cy=e.clientY;const moved=Math.hypot(gest.cx-gest.sx,gest.cy-gest.sy);
 if(gest.type==='wall'){if(placing)setGhost(toWorld(e.clientX,e.clientY));return}
 if(gest.type==='paint'){edPaint(toWorld(e.clientX,e.clientY));return}
 if(gest.type==='pend'&&moved>9){clearTimeout(lpTimer);gest.type=(gest.mouse&&gest.btn===2&&!placing&&running&&!S.editor)||(boxMode&&!placing)?'box':'pan'}
 if(gest.type==='pan'){cam.x=gest.cam0.x-(gest.cx-gest.sx)/cam.z;cam.y=gest.cam0.y-(gest.cy-gest.sy)/cam.z;clampCam()}});
function endPtr(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);clearTimeout(lpTimer);if(!gest)return;
 if(gest.type==='pinch'){if(ptrs.size===0)gest=null;else gest={type:'none',id:-1};return}
 if(gest.id!==e.pointerId){if(ptrs.size===0)gest=null;return}
 if(gest.type==='paint'){edStroke=null;edDirty=performance.now();gest=null;return}
 if(S&&S.editor&&gest.type==='pend'&&e.type==='pointerup'){edPaint(toWorld(gest.cx,gest.cy));gest=null;return}
 if(gest.type==='wall'){if(placing&&e.type==='pointerup'&&Math.hypot(gest.cx-gest.sx,gest.cy-gest.sy)>9)confirmPlace();gest=null;return}
 if(gest.type==='pend'&&running&&e.type==='pointerup')tap(gest.sx,gest.sy,gest.mouse?(gest.btn===2?'cmd':'sel'):'smart',e.shiftKey);
 else if(gest.type==='box'&&running)boxSelect(gest.sx,gest.sy,gest.cx,gest.cy,e.shiftKey);
 gest=null}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
cv.addEventListener('wheel',e=>{e.preventDefault();const w0={x:e.clientX/cam.z+cam.x,y:e.clientY/cam.z+cam.y};cam.z=clamp(cam.z*Math.exp(-e.deltaY*.0015),.45,3.2);cam.x=w0.x-e.clientX/cam.z;cam.y=w0.y-e.clientY/cam.z;clampCam()},{passive:false});
const keys=new Set();addEventListener('keydown',e=>{if(!running||paused)return;keys.add(e.key.toLowerCase());const k=e.key.toLowerCase();
 if(k==='escape'){if(placing){placing=null;panelDirty=true}else{sel=[];panelDirty=true}}if(k==='delete')act('del2');if(k==='.')nextIdle();if(k==='h')goHome()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys.delete(k);if(k==='shift'&&placing&&placing.again&&!placeMore){placing=null;lastSig='';panelDirty=true}});
function keyPan(dt){if(!keys.size)return;const s=700*dt/cam.z;if(keys.has('a')||keys.has('arrowleft'))cam.x-=s;if(keys.has('d')||keys.has('arrowright'))cam.x+=s;if(keys.has('w')||keys.has('arrowup'))cam.y-=s;if(keys.has('s')||keys.has('arrowdown'))cam.y+=s;clampCam()}
function setGhost(w){if(!placing)return;if(B[placing.type].gate)placing.type=gateTurn(placing.type,Math.floor(w.x),Math.floor(w.y),0);const d=B[placing.type];placing.tx=Math.floor(w.x-(d.w-1)/2);placing.ty=Math.floor(w.y-(d.h-1)/2);if(d.w===1&&d.h===1){placing.tx=Math.floor(w.x);placing.ty=Math.floor(w.y)}}
/* ---------- toasts ---------- */
const toastEl=$('#toasts');const once=new Map();
function toast(msg,kind,at){if(S&&S.spectate&&!/^Spectating|defeated|fallen|last kingdom/.test(msg))return;const mode=typeof SETS!=='undefined'&&SETS.msg||'small';if(running&&(mode==='off'||(mode==='warn'&&kind!=='bad')))return;
 if(mode!=='big'){const pn=document.getElementById('panel');let bt=8;if(pn&&!pn.hidden){const r=pn.getBoundingClientRect();if(r.height>0)bt=Math.max(8,innerHeight-r.top+6)}toastEl.style.setProperty('--tb',bt+'px')}
 const d=document.createElement('div');d.className='toast'+(kind?' '+kind:'');d.textContent=msg;if(at){d.style.cursor='pointer';d.onclick=()=>centerOn(at.x,at.y)}toastEl.appendChild(d);while(toastEl.children.length>3)toastEl.firstChild.remove();setTimeout(()=>d.remove(),mode==='big'?4200:at?4200:3400)}
function toastOnce(key,msg,gap=30){const t=S?S.t:0;if(once.has(key)&&t-once.get(key)<gap)return;once.set(key,t);toast(msg,'bad')}
let lastAlert=-99;
function alertAttack(t){if(!S||S.spectate||S.t-lastAlert<15)return;lastAlert=S.t;const c=ec(t);pings.push({x:c.x,y:c.y,t:S.t});noteAttack(c);sfx('horn');const name=t.k==='u'?unitTitle(t):B[t.type].n;toast(`Your ${name.toLowerCase()} is under attack! Tap to look.`,'bad',c)}

/* ---------- picking ---------- */
function unitAt(w){let best=null,bd=19;for(const u of units){if(u.gar)continue;if(u.o!==0&&isEnemy(0,u.o)&&camoOn(u))continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0),tg=ud(u).tag;const off=(tg==='cav'?20:tg==='sie'||tg==='shp'?18:15)+airAlt(u);
 const d=Math.hypot(w.px-p[0],w.py-(p[1]-off))-(u.o===0?3:0);if(d<bd){bd=d;best=u}}return best}
function animalAt(w){let best=null,bd=16;for(const a of animals){if(!vis[(a.y|0)*W+(a.x|0)])continue;const p=PJ(a.x,a.y,0);const d=Math.hypot(w.px-p[0],w.py-(p[1]-8));if(d<bd){bd=d;best=a}}return best}
/* the unfinished pieces of the same road, railway or wall run as b, nearest first: tapping one piece resumes the whole job */
function roadRest(b){const d=B[b.type];if(!(d.road||d.wall))return [];const m=new Map();for(const e of blds)if(e.o===b.o&&e.built<1&&e!==b&&(B[e.type].road||B[e.type].wall)&&!!B[e.type].road===!!d.road)m.set(e.x+','+e.y,e);const out=[],q=[b],seen=new Set([b.x+','+b.y]);while(q.length&&out.length<400){const c=q.shift();for(let dy=-1;dy<=c.h;dy++)for(let dx=-1;dx<=c.w;dx++){const k=(c.x+dx)+','+(c.y+dy);if(seen.has(k))continue;const e=m.get(k);if(e){seen.add(k);out.push(e.id);q.push(e)}}}return out}
function bldAt(w){let best=null,bk=-1e9;for(const b of blds){if(b.o!==0&&!explored[b.y*W+b.x])continue;if(B[b.type].mine&&b.o!==0&&isEnemy(0,b.o))continue;const zm=B[b.type].flat?0:(ZMX[b.type]||100)*.75;
 for(let zz=0;zz<=zm;zz+=5){const tx=(w.px/HW+(w.py+zz)/HH)/2,ty=((w.py+zz)/HH-w.px/HW)/2;if(tx>=b.x&&tx<b.x+b.w&&ty>=b.y&&ty<b.y+b.h){const k=b.x+b.y+(b.w+b.h)/2;if(k>bk){bk=k;best=b}break}}}return best}
function tap(sx,sy,mode,shift){const w=toWorld(sx,sy);shiftQ=!!shift&&mode==='cmd';if(v120Tap(w))return;
 if(missAim){const sb=ents.get(missAim);missAim=0;lastSig='';panelDirty=true;if(sb&&sb.o===0){if(w.x<1||w.y<1||w.x>=W-1||w.y>=H-1||!explored[(w.y|0)*W+(w.x|0)]){toast('Pick a spot you have seen.','bad');return}mslFire(sb,w.x,w.y)}return}
 if(placing){setGhost(w);if(mode!=='smart')confirmPlace();else{panelDirty=true;lastSig=''}return}
 const hu=unitAt(w);let hb=hu?null:bldAt(w);if(hb&&B[hb.type].road&&sel.some(id=>{const e=ents.get(id);return e&&e.k==='u'&&e.o===0})&&!(hb.o===0&&hb.built<1&&sel.some(id=>{const e=ents.get(id);return e&&e.k==='u'&&e.o===0&&canBuild(e)})))hb=null;const ha=hu||hb?null:animalAt(w);const mine=S.spectate?[]:sel.map(id=>ents.get(id)).filter(e=>e&&e.k==='u'&&e.o===0);
 if(!hu&&!hb&&!ha&&!mine.length&&!cmdMode){const ab=airAt(w);if(ab&&(ab.o===0||explored[ab.y*W+ab.x]))hb=ab}const hs=hu||hb||ha||cmdMode?null:siteAt(w);if(hs&&siteTap(hs,mine))return;
 if(cmdMode&&mine.length){const m=cmdMode;cmdMode=null;lastSig='';
  sfx(mine.some(isMil)?'ackS':'ackV');
  if(m==='patrol'){if(peace()){toast('Ceasefire! Patrols start when it ends.','bad');return}const fs=mine.filter(canFight);groupTask(fs,w,'patrol');for(const u of fs){const t=u.task;t.ax=u.x;t.ay=u.y;t.bx=t.x;t.by=t.y;t.leg=1}fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#ffd34a'});cmdMode=null;lastSig='';panelDirty=true;return}
  if(m==='amove'){amoveGroup(mine,w);fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#ff8a4a'});return}
  if(m==='gar'){if(hb&&hb.o===0&&B[hb.type].gar){for(const u of mine){if(u.nav)continue;u.task={k:'gar',id:hb.id};u.path=null}fx.push({k:'ring',x:hb.x+hb.w/2,y:hb.y+hb.h/2,t:0,life:.5,c:'#7fc0ff'})}else toast('Tap one of your towers, castles, barracks, monasteries or town centers');return}
  if(m==='trade'){if(hb&&hb.o===0&&hb.type==='market')setTrade(mine,hb);else toast('Tap one of your markets');return}}
 const selB=sel.length===1&&ents.get(sel[0]);
 if(mode!=='cmd'){
  if(hu&&hu.o===0&&!(isTransport(hu)&&mine.some(u=>!u.nav)&&!mine.includes(hu))){const now=performance.now();if(now-lastTapT<380&&lastTapId&&ents.get(lastTapId)?.type===hu.type){const v=visibleUnits().filter(u=>u.o===0&&u.type===hu.type);sel=v.map(u=>u.id).slice(0,80)}else if(shift){if(sel.indexOf(hu.id)<0)sel.push(hu.id)}else sel=[hu.id];lastTapT=now;lastTapId=hu.id;panelDirty=true;return}
  if(mode==='sel'||(!mine.length&&!(selB&&selB.k==='b'&&selB.o===0))){if(hu){sel=[hu.id];if(hu.o===0){sfx(isMil(hu)?'ackS':'ackV');voice('sel',hu)}}else if(hb){sel=[hb.id];sfx('click')}else sel=[];panelDirty=true;return}}
 if(selB&&selB.k==='b'&&selB.o===0&&!mine.length){if(hb===selB)return;if(hb&&hb.o===0&&hb!==selB&&!(hb.type==='field'||hb.built<1)){sel=[hb.id];panelDirty=true;return}
  if(hu&&mode==='smart'){sel=[hu.id];panelDirty=true;return}
  if(B[selB.type].train){const tx=Math.floor(w.x),ty=Math.floor(w.y),i=ty*W+tx;selB.rally={x:w.x,y:w.y};if(resT[i]&&resT[i]<5&&explored[i])selB.rally.rt=RTN[resT[i]],selB.rally.tx=tx,selB.rally.ty=ty;if(hb&&hb.o===0)selB.rally.bid=hb.id;
   fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#f4e07a'});toast('Rally point set')}else{sel=hb?[hb.id]:[];panelDirty=true}return}
 if(!mine.length){if(hb){sel=[hb.id];panelDirty=true}return}
 command(mine,w,hu,hb,ha,mode)}
function command(mine,w,hu,hb,ha,mode){if(v120Command(mine,w,hu,hb,ha,mode))return;
 if(hu&&hu.o===0&&isTransport(hu)){const lu=mine.filter(u=>!u.nav);if(lu.length){const room=U[hu.type].cap-(hu.cargo||[]).length;if(room<=0){toast('That transport is full.','bad');return}let cx=0,cy=0;for(const u of lu){cx+=u.x;cy+=u.y}cx/=lu.length;cy/=lu.length;
  const near=Math.hypot(hu.x-cx,hu.y-cy)<7?shoreNear(hu.x,hu.y,5):null,sp=near||shoreNear(cx,cy,20);if(!sp){toast('No shore near those troops for the ship to pull in.','bad');return}hu.moor={x:sp.x,y:sp.y};hu.moorT=S.t;lu.slice(0,room).forEach(u=>{u.task={k:'board',id:hu.id};u.path=null});if(lu.length>room)toast('Only '+room+' fit; the rest stay.','bad');if(Math.hypot(hu.x-sp.x,hu.y-sp.y)>2){hu.task={k:'move',x:sp.x,y:sp.y};hu.path=null}fx.push({k:'ring',x:sp.x,y:sp.y,t:0,life:.6,c:'#9fd0ff'});sfx('ackS');return}}
 {const tr=mine.filter(u=>isTransport(u)&&(u.cargo||[]).length);const wi=Math.floor(w.y)*W+Math.floor(w.x);if(tr.length&&!hu&&ter[wi]!==1){for(const s of tr){s.task={k:'land',x:w.x,y:w.y};s.path=null}fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#9fd0ff'});sfx('ackS');const rest=mine.filter(u=>!tr.includes(u));if(!rest.length)return;mine=rest}}{const rl=!hu&&!hb&&relicAt(w);const mk=mine.find(u=>u.type==='monk');if(rl&&mk){mk.task={k:'relic',rid:rl.id};mk.path=null;fx.push({k:'ring',x:rl.x,y:rl.y,t:0,life:.5,c:'#ffe58a'});sfx('ackV');return}}sfx(mine.some(isMil)?'ackS':'ackV');const tx=Math.floor(w.x),ty=Math.floor(w.y),i=ty*W+tx;let mark='#7fe06a';const ships=mine.filter(u=>u.nav),landU=mine.filter(u=>!u.nav);
 const attack=e=>{if(peace()){toast('Ceasefire! No fighting until it ends.','bad');return false}for(const u of mine){if(u.type==='spy'&&e.k==='b'){u.task={k:'spy',id:e.id};u.path=null;continue}if(u.type==='stower'){if(isWallB(e)){u.task={k:'dock',id:e.id};u.path=null}continue}if(!canFight(u))continue;u.task={k:'atk',id:e.id};u.path=null}voice('atk',mine.find(canFight)||mine[0]);return true};
 if(hu&&isEnemy(0,hu.o)){if(attack(hu))mark='#ff5a4a'}
 else if(hb&&isEnemy(0,hb.o)){if(attack(hb))mark='#ff5a4a'}
 else if(ha&&(ha.type==='wolf'||ha.type==='bandit')){for(const u of mine.filter(canFight)){u.task={k:'atk',id:ha.id};u.path=null}}
 else if(ha){const hunters=mine.filter(u=>canGather(u,'hunt'));for(const u of hunters){u.task={k:'hunt',id:ha.id};u.path=null}const rest=mine.filter(u=>!canGather(u,'hunt'));if(rest.length)moveGroup(rest,w)}
 else if(hb&&hb.o===0){const ws=landU.filter(canBuild),traders=landU.filter(u=>u.type==='trader');if(ws.length&&(hb.built<1||B[hb.type].drop||hb.type==='field'||hb.type==='corral'))voice('work',ws[0]);
  if(traders.length&&hb.type==='market'){setTrade(traders,hb);return}
  if(ws.length&&(hb.built<1||hb.hp<bMaxHp(hb))){for(const v of ws){if(v.task&&v.task.k==='build'&&ents.has(v.task.id)&&v.task.id!==hb.id){const q=v.task.q||(v.task.q=[]);if(!q.includes(hb.id))q.push(hb.id);continue}v.task={k:'build',id:hb.id,q:roadRest(hb)};v.path=null}}
  else if(ws.length&&hb.type==='field'){for(const v of ws){const f=hb.slots.length<5?hb:freeField(0,v.x,v.y,20);if(f){f.slots.push(v.id);v.task={k:'field',id:f.id}}else v.task=null;v.path=null}}
  else if(ws.length&&hb.type==='corral'&&hb.built>=1){let n=0;for(const v of ws){hb.slots=hb.slots.filter(id=>{const e=ents.get(id);return e&&e.task&&e.task.k==='field'&&e.task.id===hb.id});if(hb.slots.length>=3)break;if(!hb.slots.includes(v.id))hb.slots.push(v.id);v.task={k:'field',id:hb.id};v.path=null;n++}if(n<ws.length)toast(n?`The corral takes 3 herders; ${ws.length-n} stayed put.`:'This corral already has 3 herders.','bad')}
  else if(mode==='smart'&&hb.built>=1){sel=[hb.id];panelDirty=true;return}
  else if(ws.length&&B[hb.type].drop&&ws.some(v=>v.carry>0)){for(const v of ws){if(v.carry>0){v.task={k:'gather',rt:v.ct,tx:0,ty:0,ph:'ret',drop:hb.id,end:1};v.path=null}}}
  else if(B[hb.type].gar&&hb.built>=1&&(landU.every(isMil)||(hb.type==='tc'&&P[0].bell))&&landU.length){for(const u of landU){u.task={k:'gar',id:hb.id};u.path=null}mark='#7fc0ff'}
  else if(mode==='smart'){sel=[hb.id];panelDirty=true;return}
  else moveGroup(mine,w)}
 else if(resT[i]&&explored[i]){const rt=resT[i];const k=rt===5?'fish':rt===4?'berry':RTN[rt];const g=mine.filter(u=>canGather(u,k));for(const v of g){v.task={k:'gather',rt:rt===5?'fish':RTN[rt],tx,ty};v.path=null}const rest=mine.filter(u=>!canGather(u,k));if(rest.length)moveGroup(rest,w)}
 else moveGroup(mine,w);
 fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:mark})}
function setTrade(trs,mk){const others=blds.filter(b=>b.o===0&&b.type==='market'&&b!==mk&&b.built>=1);if(!others.length){toast('Build a second market far away to start trading','bad');return}
 for(const t of trs){if(t.type!=='trader')continue;let far=others[0];for(const o of others)if(Math.hypot(o.x-mk.x,o.y-mk.y)>Math.hypot(far.x-mk.x,far.y-mk.y))far=o;t.task={k:'trade',a:mk.id,b:far.id,leg:0};t.path=null}
 toast('Trade route set. Farther markets earn more gold.','good')}
function spotsNear(w,n,nav,st){st=st||1;const cx=Math.floor(w.x),cy=Math.floor(w.y);const spots=[];for(let r=0;r<(st>1?9:14)&&spots.length<n;r++)for(let y=cy-r*st;y<=cy+r*st;y+=st)for(let x=cx-r*st;x<=cx+r*st;x+=st){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r*st)continue;if(passXY(x,y,0,nav))spots.push({x:x+.5,y:y+.5})}return spots}
const FORMS={loose:'Loose',line:'Line',box:'Box',wedge:'Wedge'},FORM_K=['loose','line','box','wedge'];
function formSlots(form,n){const sl=[];if(form==='line'){const wd=Math.max(3,Math.ceil(Math.sqrt(n*3)));for(let i=0;i<n;i++){const r=Math.floor(i/wd),c=i%wd,inRow=Math.min(wd,n-r*wd);sl.push([c-(inRow-1)/2,r])}}
 else if(form==='box'){const wd=Math.ceil(Math.sqrt(n));for(let i=0;i<n;i++){const r=Math.floor(i/wd),c=i%wd,inRow=Math.min(wd,n-r*wd);sl.push([c-(inRow-1)/2,r])}}
 else{let r=0,i=0;while(i<n){const inRow=Math.min(r+1,n-i);for(let c=0;c<inRow;c++){sl.push([c-(inRow-1)/2,r]);i++}r++}}return sl}
function formationTask(grp,w,k){const form=S.form;let cx=0,cy=0;for(const u of grp){cx+=u.x;cy+=u.y}cx/=grp.length;cy/=grp.length;let dx=w.x-cx,dy=w.y-cy;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const rx=-dy,ry=dx,sp=.95;
 const cat=u=>{const d=ud(u);return d.tag==='sie'?3:uRng(u)>0||d.heal?2:d.tag==='cav'&&form==='wedge'?0:1};const sorted=grp.slice().sort((a,b)=>cat(a)-cat(b));const slots=formSlots(form,grp.length);
 const order=slots.map((s,i)=>i).sort((a,b)=>slots[a][1]-slots[b][1]||slots[a][0]-slots[b][0]);let gs=99;for(const u of grp)gs=Math.min(gs,uSpd(u));
 let i=0;while(i<sorted.length){const row=slots[order[i]][1];const ids=[];while(i<sorted.length&&slots[order[i]][1]===row){ids.push(i);i++}
  const us=ids.map(j=>sorted[j]).sort((a,b)=>(a.x*rx+a.y*ry)-(b.x*rx+b.y*ry));ids.forEach((j,n)=>{const s=slots[order[j]];let tx=w.x+rx*s[0]*sp-dx*s[1]*sp,ty=w.y+ry*s[0]*sp-dy*s[1]*sp;
   if(!passXY(Math.floor(tx),Math.floor(ty),0,0)){const alt=spotsNear({x:tx,y:ty},1,0)[0];if(alt){tx=alt.x;ty=alt.y}}const u=us[n];u.task={k,x:tx,y:ty,gs:L>4?gs:0};u.path=null;u.home={x:tx,y:ty}})}markBanner(grp,w)}
function groupTask(us,w,k){if(us.length&&us[0].o===0)voice(k==='move'?'move':'atk',us[0]);for(const nav of [0,1]){const grp=us.filter(u=>u.nav===nav);if(!grp.length)continue;if(!nav&&grp.length>1&&S.form&&S.form!=='loose'&&(k==='move'||k==='amove'||k==='patrol')&&grp.some(isMil)){formationTask(grp,w,k);continue}if(grp.length===1){grp[0].task={k,x:w.x,y:w.y};grp[0].path=null;grp[0].home={x:w.x,y:w.y};continue}
 /* each unit gets its own spot (ships every second tile); the far side of the block is handed out first to whoever is nearest, so nobody has to push through
    units that have already parked; the group keeps the pace of its slowest non-siege member so it arrives together */
 const big=nav||grp.some(u=>u.r>.55);let spots=spotsNear(w,grp.length,nav,big?2:1);if(spots.length<grp.length&&big)spots=spotsNear(w,grp.length,nav,1);let gx=0,gy=0;for(const u of grp){gx+=u.x;gy+=u.y}gx/=grp.length;gy/=grp.length;let dx=w.x-gx,dy=w.y-gy;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
 let gs=99,ga=99;for(const u of grp){const v=uSpd(u);ga=Math.min(ga,v);if(ud(u).tag!=='sie')gs=Math.min(gs,v)}if(gs===99)gs=ga;spots.sort((a,b)=>(b.x*dx+b.y*dy)-(a.x*dx+a.y*dy));const rem=grp.slice();
 for(const sp of spots){if(!rem.length)break;let bi=0,bd=1e9;rem.forEach((u,k2)=>{const d=Math.hypot(u.x-sp.x,u.y-sp.y);if(d<bd){bd=d;bi=k2}});const u=rem.splice(bi,1)[0];u.task={k,x:sp.x,y:sp.y,gs:L>5?gs:0,grp:1};u.path=null;u.home={x:sp.x,y:sp.y}}
 for(const u of rem){u.task={k,x:w.x,y:w.y,grp:1};u.path=null}}}
const moveGroup=(us,w)=>groupTask(us,w,'move');
const amoveGroup=(us,w)=>{if(peace()){toast('Ceasefire! Moving without attacking.');return groupTask(us,w,'move')}groupTask(us.filter(canFight),w,'amove');groupTask(us.filter(u=>!canFight(u)),w,'move')};
function visibleUnits(){const x0=cam.x,y0=cam.y,x1=cam.x+VW/cam.z,y1=cam.y+VH/cam.z;return units.filter(u=>{if(u.gar)return false;const p=PJ(u.x,u.y,0);return p[0]>=x0&&p[0]<=x1&&p[1]>=y0&&p[1]<=y1})}
function boxSelect(sx,sy,ex,ey,shift){const a=toWorld(Math.min(sx,ex),Math.min(sy,ey)),b=toWorld(Math.max(sx,ex),Math.max(sy,ey));
 let us=units.filter(u=>{if(u.o!==0||u.gar)return false;const p=PJ(u.x,u.y,0);return p[0]>=a.px-6&&p[0]<=b.px+6&&p[1]-14>=a.py-10&&p[1]-14<=b.py+10});
 if(us.some(isMil)&&us.some(u=>!isMil(u))&&!shift)us=us.filter(isMil);
 if(!us.length){if(!shift)sel=[];panelDirty=true;return}sel=(shift?sel.concat(us.map(u=>u.id)):us.map(u=>u.id)).slice(0,80);panelDirty=true}
function nextIdle(){const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar);if(!idle.length){toast('No idle villagers');return}S.idleIx=((S.idleIx||0)+1)%idle.length;const u=idle[S.idleIx];sel=[u.id];centerOn(u.x,u.y);panelDirty=true}
function goHome(){const b=blds.find(b=>b.o===0&&b.type==='tc')||blds.find(b=>b.o===0);if(b)centerOn(b.x+b.w/2,b.y+b.h/2)}
mini.addEventListener('pointerdown',e=>{if(!S)return;const r=mini.getBoundingClientRect();const go=ev=>{const mx=(ev.clientX-r.left)/r.width*288,my=(ev.clientY-r.top)/r.height*144;const a=144/W;const u=(mx-144)/a,v=my*2/a;centerOn((v+u)/2,(v-u)/2)};go(e);mini.setPointerCapture(e.pointerId);mini.onpointermove=ev=>{if(ev.buttons||ev.pointerType!=='mouse')go(ev)};mini.onpointerup=()=>{mini.onpointermove=null}});
$('#bIdle').onclick=nextIdle;$('#bHome').onclick=goHome;
$('#bArmy').onclick=()=>{const a=units.filter(u=>u.o===0&&isMil(u)&&!u.gar);if(!a.length){toast('You have no army yet');return}const same=a.length===sel.length&&a.every(u=>sel.includes(u.id));sel=a.map(u=>u.id).slice(0,80);if(same){let x=0,y=0;for(const u of a){x+=u.x;y+=u.y}centerOn(x/a.length,y/a.length)}panelDirty=true};
$('#bBox').onclick=()=>{boxMode=!boxMode;$('#bBox').classList.toggle('on',boxMode);toast(boxMode?'Box select on: drag to select. Pinch or the minimap to move.':'Box select off')};

/* ---------- panel ---------- */
const panel=$('#panel'),info=$('#info'),acts=$('#acts');let panelDirty=true,lastSig='',tab='eco',delArm=0,batch5=false;
const SHORT={'Lumber Camp':'Lumber','Archery Range':'Archery','Siege Workshop':'Siege','Town Center':'Town Ctr','Stone Tower':'Tower','Sentry Tower':'Sentry','Stone Wall':'Wall','Battering Ram':'Ram','Crossbowman':'Crossbow','Scout Rider':'Scout','Double-Bit Axe':'Axe','Horse Collar':'Collar','Heavy Plow':'Plow','Gold Mining':'Gold Mine','Stone Mining':'Stone Mine','Shaft Mining':'Shaft Mine','Iron Casting':'Iron Cast','Bodkin Arrow':'Bodkin','Scale Armor':'Scale','Chain Mail':'Chain','Wheelbarrow':'Barrow','Town Phase':'Town','City Phase':'City','Treadmill Crane':'Crane','Wicker Baskets':'Baskets','Fishing Nets':'Nets','Horse Barding':'Barding','Herbal Medicine':'Herbal','Conscription':'Conscript','Architecture':'Architect','Fishing Boat':'Fish Boat','War Galley':'Galley','Trade Cart':'Trader','Camel Rider':'Camel','Horse Archer':'Horse Arch','Landsknecht':'Landsk.','Woad Raider':'Woad','Longbowman':'Longbow','Cataphract':'Cataphr.','Richard the Lionheart':'Richard','Joan of Arc':'Joan','Frederick Barbarossa':'Barbarossa','Minamoto Yoshitsune':'Yoshitsune','Harald Hardrada':'Harald','William Wallace':'Wallace','Storehouse':'Storehouse','Farmstead':'Farmstead','Monastery':'Monastery'};
function selection(){const es=sel.map(id=>ents.get(id)).filter(e=>e&&!(e.k==='u'&&e.gar));sel=es.map(e=>e.id);if(!es.length)return{k:'none',es};if(es[0].k==='b')return{k:es[0].o===0?'bld':'enemy',es};if(es[0].o!==0)return{k:'enemy',es};return{k:'units',es}}
const nmSpan=n=>{n=SHORT[n]||n;return`<span class="nm${n.length>10?' lg':''}">${n}</span>`};
function btn(a,icon,name,cost,ok,cls='',sub){name=SHORT[name]||name;return`<button class="ab ${ok?'':'no'} ${cls}" data-a="${a}"><img src="${ICON[icon]||''}" alt="">${nmSpan(name)}${cost?`<span class="cs">${costStr(cost)}</span>`:sub?`<span class="cs">${sub}</span>`:''}</button>`}
function taskText(u){const t=u.task;if(!t)return isMil(u)?'Ready':'Idle';const m={move:'Moving',amove:'Attack-moving',patrol:'Patrolling',atk:'Attacking',build:'Building',gar:'Heading inside',heal:'Healing',trade:'Trading'};if(m[t.k])return m[t.k];
 const cap=P[0].m.carry;if(t.k==='field')return t.ph==='ret'?'Carrying food home':`Farming (${Math.floor(u.carry)}/${cap})`;if(t.k==='hunt')return t.ph==='ret'?'Carrying meat home':`Hunting (${Math.floor(u.carry)})`;
 if(t.k==='gather'){const v={wood:'Chopping wood',gold:'Mining gold',stone:'Mining stone',food:'Picking berries',fish:'Fishing'}[t.rt];return t.ph==='ret'?`Carrying ${t.rt} home`:`${v} (${Math.floor(u.carry)})`}return''}
// a villager is named for the work they are doing (Lumberjack, Farmer, ...); idle or walking they are a plain villager again
const JOBN={wood:'Lumberjack',gold:'Gold Miner',stone:'Stone Miner',iron:'Iron Miner',food:'Forager',fish:'Fisher'};
function unitTitle(u){const d=ud(u);if(u.nm)return '\u201c'+u.nm+'\u201d \u00b7 '+d.n;if(d.tag!=='vil'||!u.task)return d.n;const t=u.task;
 if(t.k==='gather')return JOBN[t.rt]||d.n;if(t.k==='hunt')return 'Hunter';if(t.k==='build'||t.k==='repair')return 'Builder';
 if(t.k==='field'){const b=ents.get(t.id);return b&&b.type==='corral'?'Shepherd':'Farmer'}return d.n}
const RANKN=['','Veteran','Elite','Champion'];const STN={agg:'Aggressive',def:'Defensive',hold:'Hold ground',pas:'Passive'};
function renderPanel(){if(!S)return;const s=selection(),p=P[0];
 if(placing){panel.hidden=false;const d=B[placing.type];const wallStage=d.road?'Drag along the ground to lay the road. Lift your finger and your villagers pave it.':d.gate?'Tap where the gate goes. Put it across a wall and it turns to match and takes the place of three pieces.':d.wall?'Drag along the ground from where the wall starts to where it ends. Lift your finger to build it.':d.water?'Tap the water next to the shore, then press the check.':d.any?'Tap the map, then press the check.':'Tap inside your territory (dashed line), then press the check.';
  info.innerHTML=`<div class="por"><img src="${portB(placing.type,0)}" alt=""></div><div class="tx"><h4>${d.n}</h4><div class="st">${costStr(d.cost)}${wallDrag(d)?' per tile':''}</div><div class="st">${wallStage}</div></div>`;
  const sig='place'+(placing.ax!=null)+(placing.tx!=null)+placeMore;if(sig!==lastSig){lastSig=sig;acts.innerHTML=btn('pok','ok','Place',null,placing.tx!=null,'ok')+btn('pmore','ok','Keep placing',null,true,placeMore?'ok':'',placeMore?'on':'off')+btn('pno','no',placing.again?'Done':'Cancel',null,true,'x')}return}
 if(s.k==='none'){panel.hidden=true;lastSig='';return}panel.hidden=false;
 if(s.es[0].k==='u'){const es=s.es;
  if(es.length===1){const u=es[0],d=ud(u),mx=uMaxHp(u);const f=u.hp/mx;
   info.innerHTML=`<div class="por"><img src="${portU(u.type,u.o)}" alt=""></div><div class="tx"><h4>${unitTitle(u)}${u.o!==0?' ('+P[u.o].civN+')':''}</h4><div class="hp ${f<.35?'lo':''}"><i style="width:${f*100}%"></i></div><div class="st"><b>${Math.ceil(u.hp)}/${mx}</b> HP${d.atk?` · Atk <b>${Math.round(uAtk(u))}</b>`:''} · Arm <b>${uArm(u,'m')}/${uArm(u,'p')}</b>${uRng(u)?` · Rng <b>${uRng(u)}</b>`:''}${u.vn?` · <b>${vetName(u)}</b>`:''}${u.kills?` · ${u.kills} kill${u.kills===1?'':'s'}`:''}</div>${u.o===0?`<div class="st">${taskText(u)}${isMil(u)&&canFight(u)?' · '+STN[u.stance]:''}${d.hero?' · '+d.d:''}</div>`:''}</div>`}
  else{const g={};for(const u of es)g[u.type]=(g[u.type]||0)+1;info.innerHTML=`<div class="tx"><h4>${es.length} units selected</h4><div class="grp">${Object.keys(g).map(t=>`<button data-a="only:${t}"><img src="${ICON['u_'+t]}" alt=""><b>${g[t]}</b></button>`).join('')}</div></div>`}
  if(s.k==='enemy'){if(lastSig!=='en'){lastSig='en';acts.innerHTML=''}return}
  const nB=es.filter(canBuild).length,nF=es.filter(u=>isMil(u)&&!canBuild(u)&&canFight(u)).length,workers=nB>0&&nB>=nF,mil=es.some(u=>isMil(u)&&canFight(u)),trd=es.some(u=>u.type==='trader');const da=delArm>performance.now();
  let html='',sig='u'+(S.form||'')+workers+mil+tab+p.phase+(da?'d':'')+(cmdMode||'')+es.map(u=>u.stance).join('');
  if(workers){html+=`<div class="tabs"><button data-a="tab:eco" class="${tab==='eco'?'on':''}">Economy</button><button data-a="tab:mil" class="${tab==='mil'?'on':''}">Military</button><button data-a="tab:def" class="${tab==='def'?'on':''}">Defense</button></div>`;
   for(const t of BUILD_TABS[tab]){const d=B[t];if(d.out&&p.phase>=d.out)continue;if(d.ph>p.phase+1)continue;if(d.ph>p.phase){html+=`<button class="ab no" data-a="lock:${t}"><img src="${ICON['b_'+t]}" alt="">${nmSpan(d.n)}<span class="cs">${PHASE[d.ph]}</span></button>`;continue}if(d.tq&&p.techs.indexOf(d.tq)<0){html+=`<button class="ab no" data-a="lock:${t}"><img src="${ICON['b_'+t]}" alt="">${nmSpan(d.n)}<span class="cs">${TECH[d.tq].n}</span></button>`;continue}const ok=afford(p,d.cost);sig+=ok?1:0;html+=btn('build:'+t,'b_'+t,d.n,d.cost,ok)}}
  html+=abilButtons(es);{const [vh,vs]=v120UnitBtns(es);html+=vh;sig+=vs}if(es.some(u=>u.k==='u'&&u.o===0&&u.flee>S.t))html+=btn('rally','st_agg','Rally',null,true,'ok');
  if(mil){const st=es.find(u=>isMil(u)).stance;for(const k of ['agg','def','hold','pas'])html+=btn('stance:'+k,'st_'+k,STN[k],null,true,st===k?'ok':'');html+=btn('amove','amove','Attack-move',null,true,cmdMode==='amove'?'ok':'');html+=btn('patrol','patrol','Patrol',null,true,cmdMode==='patrol'?'ok':'');html+=btn('form','form_'+(S.form||'loose'),'Form: '+FORMS[S.form||'loose'],null,true,'');}
  {const trs=es.filter(u=>u.k==='u'&&isTransport(u));const n=trs.reduce((a,s)=>a+(s.cargo||[]).length,0);if(trs.length){html+=btn('unloadship','unload','Unload ('+n+')',null,n>0);sig+='T'+n}}
  if(es.some(u=>!u.nav))html+=btn('gar','gar','Garrison',null,true,cmdMode==='gar'?'ok':'');
  if(trd)html+=btn('trade','trade','Trade route',null,true,cmdMode==='trade'?'ok':'');
  html+=btn('stop','stop','Stop',null,true)+btn(da?'del2':'del','del',da?'Sure?':'Delete',null,true);
  if(cmdMode)html+=`<div class="hint">${cmdMode==='patrol'?'Tap a spot. Your soldiers walk back and forth between here and there, fighting any enemy they spot.':cmdMode==='amove'?'Tap a spot. Your soldiers fight anything they meet on the way.':cmdMode==='gar'?'Tap a tower, castle, town center, barracks or monastery to go inside. Units inside heal and add arrows.':'Tap one of your markets.'}</div>`;
  if(sig!==lastSig){lastSig=sig;acts.innerHTML=html}return}
 const b=s.es[0],d=B[b.type],mx=bMaxHp(b),f=b.hp/mx;let st='';
 if(b.built<1)st=`Building <b>${Math.floor(b.built*100)}%</b>`;else if(d.pop)st=`Houses <b>${d.pop}</b>`;
 if(d.gar)st+=` · Inside <b>${b.gar.length}/${d.gar}</b>`;if(b.type==='field')st+=` · Farmers <b>${b.slots.length}/5</b>`;
 if(b.cp<cpMax(b)-1)st+=` · Capture <b>${Math.round(b.cp/cpMax(b)*100)}%</b>`;if(b.type==='wonder'&&b.built>=1&&S.wonderWin)st+=` · Victory in <b>${Math.max(0,Math.ceil((600-(S.t-b.wonderT))/60))} min</b>`;
 let q='';if(b.o===0&&b.queue.length)q=`<div class="q">${b.queue.map((it,k)=>{const tm=qTime(it)/(it.u?p.m.train:1);return`<button data-a="cancel:${k}" aria-label="Cancel"><img src="${ICON[it.u?'u_'+it.u:'t_'+it.t]}" alt="">${(it.n||1)>1?`<b class="qn">${it.n}</b>`:''}${k===0?`<i style="width:${Math.min(100,it.p/tm*100)}%"></i>`:''}</button>`}).join('')}</div>`;
 info.innerHTML=`<div class="por"><img src="${portB(b.type,b.o)}" alt=""></div><div class="tx"><h4>${upgN(b)}${b.o!==0?' ('+P[b.o].civN+')':''}</h4><div class="hp ${f<.35?'lo':''}"><i style="width:${f*100}%"></i></div><div class="st"><b>${Math.ceil(b.hp)}/${mx}</b> HP${st?' · '+st:''}</div>${q}</div>`;
 if(b.o!==0){if(lastSig!=='en'){lastSig='en';acts.innerHTML=''}return}
 const da=delArm>performance.now();let html='',sig='b'+b.id+p.phase+b.built+(b.queue.length>=5)+p.techs.length+(p.bell?1:0)+(da?'d':'')+blds.reduce((a,x)=>a+x.queue.length,0)+batch5+b.gar.length+(p.hero?1:0)+phaseCount(p,0)+phaseCount(p,1);
 if(b.built>=1){const tl=trainList(b);for(const t of tl){const ud2=U[t];if(ud2.ph>p.phase){html+=`<button class="ab no" data-a="lockU:${t}"><img src="${ICON['u_'+t]}" alt="">${nmSpan(ud2.n)}<span class="cs">${PHASE[ud2.ph]}</span></button>`;continue}
   const n=batch5&&!isHero(t)?5:1;const c0=costOf(p,ud2.cost,'u',t),c={};for(const r in c0)c[r]=c0[r]*n;const ok=afford(p,c)&&b.queue.length<5&&unitOk(p,t,b);sig+=ok?1:0;html+=btn('train:'+t,'u_'+t,ud2.n,c,ok)}
  if(tl.length&&tl.some(t=>!isHero(t)))html+=btn('batch',batch5?'batch':'batch1',batch5?'Batch ×5':'Batch ×1',null,true,batch5?'ok':'');
  for(const t of d.tech||[]){if(!techOk(p,t))continue;const tc=TECH[t];const c=costOf(p,tc.cost,'t');let ok=afford(p,c)&&b.queue.length<5;let sub=null;if(tc.up){const n=phaseCount(p,tc.ph);ok=ok&&n>=tc.need;sig+=n;if(n<tc.need){html+=btn('tech:'+t,'t_'+t,tc.n,null,false,'',`${n}/${tc.need} bldgs`);continue}}sig+=ok?1:0;html+=btn('tech:'+t,'t_'+t,tc.n,c,ok)}
  if(b.type==='tc')html+=p.bell?btn('clear','clear','All clear',null,true):btn('bell','bell',p.phase>=7?'Sound siren':p.phase>=6?'Sound alarm':'Ring bell',null,true);
  if(d.gar&&b.gar.length)html+=btn('unload','unload','Unload all',null,true);
  if(d.station&&b.o===0){const [sh,ss]=stationPanel(b);html+=sh;sig+=ss}
  if(b.type==='silo'&&b.o===0){const [sh,ss]=siloPanel(b);html+=sh;sig+=ss}{const [vh,vs]=v120Panel(b);html+=vh;sig+=vs}
  if(d.gate){html+=btn('lock','lock',b.locked?'Unlock gate':'Lock gate',null,true,b.locked?'ok':'');sig+=b.locked?'L':''}
  if(UPG[b.type]&&b.o===0&&b.built>=1&&!b.lvl&&(p.phase<6||b.upgT)){const U2=UPG[b.type];html+=btn('bupg','b_'+b.type,b.upgT?'Upgrading…':U2.n,b.upgT?null:U2.cost,!b.upgT&&p.phase>=U2.ph&&afford(p,U2.cost),'',p.phase<U2.ph?PHASE[U2.ph]:null);sig+=b.upgT?'U':'u'}
  if((b.type==='tc'||b.type==='castle')&&b.o===0&&b.built>=1&&!S.hot&&!S.mission&&!S.tut&&p.phase<6){const ok=tournOk()&&afford(p,{food:150,gold:100});html+=btn('tourn','u_knight','Tournament',tournOk()?{food:150,gold:100}:null,ok,'',p.phase<1?PHASE[1]:tournOk()?null:'Later');sig+=ok?'T':'t'}
  if(b.type==='temple'&&b.o===0&&b.built>=1){const [mh,ms]=mirButtons(b,p);html+=mh;sig+='m'+ms}
  if(b.type==='tc'){html+=btn('autorep','repair','Auto-repair: '+(p.autoRep?'On':'Off'),null,true,p.autoRep?'ok':'');sig+=p.autoRep?'R':''}
  if(d.market){for(const r of ['food','wood','stone']){const pr=p.barter[r];html+=btn('buy:'+r,r,'Buy 100',null,p.res.gold>=Math.round(pr*(1+.2*p.m.barter)),'',Math.round(pr*(1+.2*p.m.barter))+' gold')+btn('sell:'+r,r,'Sell 100',null,p.res[r]>=100,'',Math.round(pr*(1-.25*p.m.barter))+' gold')}sig+=JSON.stringify(p.barter)+Math.floor(p.res.gold/50)}}
 html+=btn(da?'del2':'del','del',da?'Sure?':'Delete',null,true);
 if(d.train&&b.built>=1)html+=`<div class="hint">Tap the map to set a rally point. Tap a tree, mine or field to send new workers straight there.</div>`;
 if(sig!==lastSig){lastSig=sig;acts.innerHTML=html}}
function act(a){if(S&&S.spectate){toast('Spectating: the computer plays every kingdom.');return}const p=P[0];const [k,v]=a.split(':');const s=selection();
 if(k==='tab'){tab=v;lastSig='';return}
 if(k==='lock'&&v&&B[v]){if(B[v].tq&&P[0].phase>=B[v].ph){toast(B[v].n+' needs the '+TECH[B[v].tq].n+' research (Market)');return}toast(B[v].n+' unlocks in the '+PHASE[B[v].ph]+' Phase');return}if(k==='lockU'){toast(U[v].n+' unlocks in the '+PHASE[U[v].ph]+' Phase');return}
 if(k==='only'){sel=s.es.filter(u=>u.type===v).map(u=>u.id);panelDirty=true;return}
 if(k==='build'){const d=B[v];if(!afford(p,d.cost)){if(wallDrag(d)||d.road){toast('Need '+need(p,d.cost),'bad');return}toast('You cannot pay for it yet (need '+need(p,d.cost)+'). Place it anyway as a plan and your villagers build it when you can.')}const c=toWorld(VW/2,VH*.45);placing={type:v,tx:null,ty:null,ax:null,ay:null};setGhost(c);lastSig='';cmdMode=null;return}
 if(k==='pok'){confirmPlace();lastSig='';return}if(k==='pmore'){placeMore=!placeMore;lastSig='';panelDirty=true;return}if(k==='pno'){placing=null;lastSig='';panelDirty=true;return}
 if(k==='stop'){for(const u of s.es)if(u.k==='u'){u.task=null;u.path=null;u.home={x:u.x,y:u.y}}cmdMode=null;return}
 if(k==='stance'){for(const u of s.es)if(u.k==='u'&&isMil(u)){u.stance=v;u.home={x:u.x,y:u.y};if(v==='pas'&&u.task&&u.task.k==='atk')u.task=null}lastSig='';return}
 if(k==='unloadship'){for(const id of sel){const s=ents.get(id);if(isTransport(s)&&(s.cargo||[]).length)unloadShip(s)}lastSig='';return}
 if(k==='abil'){abilAct(v);return}if(k==='v120'){v120Act(v,s);return}if(k==='rally'){rallyAct();return}if(k==='tourn'){tournAct();return}if(k==='mir'){const bb=s.es.find(e=>e.k==='b');if(bb)miracle(0,v,bb);return}if(k==='bupg'){const bb=s.es.find(e=>e.k==='b');if(bb)bupgAct(bb);return}if(k==='inside'){const bb=s.es.find(e=>e.k==='b');if(bb)showInside(bb);return}if(k==='form'){S.form=FORM_K[(FORM_K.indexOf(S.form||'loose')+1)%FORM_K.length];lastSig='';panelDirty=true;toast('Formation: '+FORMS[S.form]+(S.form==='loose'?'':'. Melee in front, archers behind, siege at the back.'));return}
 if(k==='amove'||k==='patrol'||k==='gar'||k==='trade'){cmdMode=cmdMode===k?null:k;lastSig='';return}
 if(k==='del'){delArm=performance.now()+2500;lastSig='';return}
 if(k==='del2'){delArm=0;for(const e of s.es){if(e.o!==0)continue;if(e.k==='b'&&e.built<1)refund(p,B[e.type].cost,1-e.built);kill(e,0,true)}lastSig='';return}
 if(k==='batch'){batch5=!batch5;lastSig='';return}
 const b=s.es[0];if(!b||b.k!=='b')return;
 if(k==='train'){const ud2=U[v];if(b.queue.length>=5){toast('Queue is full');return}if(!unitOk(p,v,b)){toast(isHero(v)?'You can only have one hero at a time':v==='train'?'One goods train for each station you own.':'Not available yet');return}const n=batch5&&!isHero(v)?5:1;const c0=costOf(p,ud2.cost,'u',v),c={};for(const r in c0)c[r]=c0[r]*n;if(!afford(p,c)){toast('Need '+need(p,c),'bad');return}pay(p,c);b.queue.push({u:v,p:0,n,cost:c});lastSig='';return}
 if(k==='tech'){const tc=TECH[v];if(!techOk(p,v))return;if(tc.up&&!phaseReady(p,v)){toast(`You need ${tc.need} ${tc.ph?'Town-phase or later ':''}buildings first${tc.ph?'':' (houses and farmsteads count)'}`,'bad');return}const c=costOf(p,tc.cost,'t');if(!afford(p,c)){toast('Need '+need(p,c),'bad');return}pay(p,c);b.queue.push({t:v,p:0,cost:c});lastSig='';return}
 if(k==='cancel'){const it=b.queue[+v];if(!it)return;const c=it.cost||(it.u?costOf(p,U[it.u].cost,'u',it.u):costOf(p,TECH[it.t].cost,'t'));refund(p,c,it.done?1-it.done/(it.n||1):1);b.queue.splice(+v,1);lastSig='';return}
 if(k==='bell'){ringBell(0,true);lastSig='';return}if(k==='clear'){ringBell(0,false);lastSig='';return}
 if(k==='unload'){unload(b);lastSig='';return}if(k==='msl'){mslAct(b);lastSig='';panelDirty=true;return}if(k==='rsend'){trainSend(b,+v);lastSig='';return}
 if(k==='lock'){b.locked=!b.locked;lastSig='';toast(b.locked?'Gate locked. Nobody can pass, not even your units.':'Gate unlocked');return}
 if(k==='autorep'){p.autoRep=!p.autoRep;lastSig='';toast(p.autoRep?'Auto-repair on: nearby villagers fix damaged buildings once the fighting stops there. Repairs cost a little of the building\'s price.':'Auto-repair off');return}
 if(k==='buy'||k==='sell'){if(!barter(p,v,k==='buy'))toast(k==='buy'?'Not enough gold':'Need 100 '+v,'bad');lastSig='';return}}
panel.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;act(t.dataset.a);renderPanel()});
function updTop(){const p=P[0];{const mo=p.phase>=7,eo=$('#r-oil'),ei=$('#r-iron');if(eo&&eo.hidden===mo){eo.hidden=!mo;if(ei)ei.hidden=mo}if(eo)eo.classList.toggle('low',!!p.dry)}for(const r of R4.concat(STRAT)){const el=$('#r-'+r+' b');if(!el)continue;const v=Math.floor(p.res[r]||0);if(el.textContent!==String(v))el.textContent=v}
 $('#r-pop b').textContent=p.pop+'/'+p.popCap;$('#r-pop').classList.toggle('warn',p.pop>=p.popCap);
 let ag=PHASE[p.phase]+' Phase';for(const b of blds)if(b.o===0&&b.queue.length&&b.queue[0].t&&TECH[b.queue[0].t].up){ag=`${PHASE[p.phase+1]} ${Math.floor(b.queue[0].p/TECH[b.queue[0].t].tm*100)}%`}
 $('#age b').textContent=ag;const t=Math.floor(S.t);const pc=peace()?' · Peace '+Math.floor((S.peace-S.t)/60)+':'+String(Math.floor((S.peace-S.t)%60)).padStart(2,'0'):'';$('#age small').textContent=(seasonsOn()?SEAS[seasonIx()]+(nightF()>.3?' night':'')+(wxWet()?(S.wx.k==='storm'?' storm':' rain'):'')+' · ':'')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+pc;
 const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar).length;const bi=$('#bIdle .badge');bi.textContent=idle||'';
 const army=units.filter(u=>u.o===0&&isMil(u)).length;const ba=$('#bArmy .badge');ba.textContent=army||'';ba.style.background=army?'#3f6ea8':''}

/* ---------- phone controls: groups, quick select, alerts, speed ---------- */
function longPress(el,onTap,onLong){let t=0,fired=false;el.addEventListener('pointerdown',e=>{fired=false;clearTimeout(t);t=setTimeout(()=>{fired=true;onLong();if(SETS.vib&&navigator.vibrate)try{navigator.vibrate(15)}catch(_){}},480)});
 const end=()=>clearTimeout(t);el.addEventListener('pointerup',end);el.addEventListener('pointerleave',end);el.addEventListener('pointercancel',end);
 el.addEventListener('click',e=>{e.preventDefault();if(fired){fired=false;return}onTap()})}
function groupIds(g){if(!S.groups)S.groups=[[],[],[]];const ids=S.groups[g].filter(id=>{const e=ents.get(id);return e&&!e.dead&&e.o===0&&!e.gar});S.groups[g]=ids;return ids}
function saveGroup(g){if(!sel.length){toast('Select some units first, then hold a group button to save them');return}if(!S.groups)S.groups=[[],[],[]];S.groups[g]=sel.filter(id=>{const e=ents.get(id);return e&&e.k==='u'&&e.o===0});toast(`Group ${g+1} saved (${S.groups[g].length})`,'good');updGroups()}
function tapGroup(g){const ids=groupIds(g);if(!ids.length){if(sel.length)saveGroup(g);else toast(`Group ${g+1} is empty. Select units, then hold this button to save them.`);return}
 const same=ids.length===sel.length&&ids.every(id=>sel.includes(id));sel=ids.slice();panelDirty=true;lastSig='';
 if(same){let x=0,y=0;for(const id of ids){const e=ents.get(id);x+=e.x;y+=e.y}centerOn(x/ids.length,y/ids.length)}}
function updGroups(){if(!S)return;for(let g=0;g<3;g++){const b=document.querySelector(`#groups [data-g="${g}"] .badge`);if(b){const n=groupIds(g).length;b.textContent=n||'';}}}
document.querySelectorAll('#groups [data-g]').forEach(b=>{const g=+b.dataset.g;longPress(b,()=>tapGroup(g),()=>saveGroup(g))});
function selectAllIdle(){const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar);if(!idle.length){toast('No idle villagers');return}sel=idle.map(u=>u.id);panelDirty=true;lastSig='';toast(`${idle.length} idle villager${idle.length>1?'s':''} selected`)}
{const b=$('#bIdle');b.onclick=null;longPress(b,nextIdle,selectAllIdle)}
{const b=$('#bArmy');const tapA=b.onclick;b.onclick=null;longPress(b,()=>tapA&&tapA.call(b),()=>{const a=units.filter(u=>u.o===0&&isMil(u)&&!u.gar&&!u.task);if(!a.length){toast('No idle soldiers');return}sel=a.map(u=>u.id);panelDirty=true;lastSig='';toast(`${a.length} idle soldier${a.length>1?'s':''} selected`)})}
/* attack alert button */
let lastAtk=null;
function noteAttack(c){lastAtk={x:c.x,y:c.y,t:S.t}}
$('#alertBtn').onclick=()=>{if(lastAtk)centerOn(lastAtk.x,lastAtk.y)};
function updAlert(){const on=!!(lastAtk&&S&&S.t-lastAtk.t<20);const b=$('#alertBtn');if(b.hidden===on)b.hidden=!on}
/* speed and pause */
const SPEEDS=[1,1.5,2,3];
function setSpeedLbl(){$('#spdBtn').textContent=(S?S.speed:1.5)+'×';$('#pauseBtn').classList.toggle('on',paused&&$('#pause').hidden);$('#pausedBar').hidden=!(paused&&$('#pause').hidden&&running)}
$('#spdBtn').onclick=()=>{const i=SPEEDS.indexOf(S.speed);S.speed=SPEEDS[(i+1)%SPEEDS.length];setSpeedLbl();if(typeof setSpeedUI==='function')setSpeedUI();toast('Speed '+S.speed+'×')};
$('#pauseBtn').onclick=()=>{paused=!paused;setSpeedLbl()};
$('#pausedBar').onclick=()=>{paused=false;setSpeedLbl()};

/* ---------- victory modes: king of the hill, regicide, last castle ---------- */
const VMODES={conquest:'Conquest',wonder:'Wonder',hill:'King of the Hill',regicide:'Regicide',castle:'Last Castle'};
const vmode=()=>(S&&S.vmode)||'conquest';
function freeRect(x,y,w,h){if(x<1||y<1||x+w>=W-1||y+h>=H-1)return false;for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){const i=yy*W+xx;if(block[i]||occ[i]||ter[i]===1||ter[i]===4)return false}return true}
function clearRect(cx,cy,r){for(let y=Math.max(1,cy-r);y<=Math.min(H-2,cy+r);y++)for(let x=Math.max(1,cx-r);x<=Math.min(W-2,cx+r);x++){const i=y*W+x;if(resT[i]&&resT[i]!==5&&Math.hypot(x-cx,y-cy)<=r)clearRes(i)}}
function setupMode(starts){const m=vmode();
 if(m==='castle'){for(const tc of blds.filter(b=>b.type==='tc')){let done=false;for(let r=5;r<14&&!done;r++)for(let k=0;k<24&&!done;k++){const a=k/24*6.283;const x=Math.round(tc.x+2+Math.cos(a)*r-2),y=Math.round(tc.y+2+Math.sin(a)*r-2);if(freeRect(x-1,y-1,6,6)){mkBld('castle',tc.o,x,y,true);done=true}}
  if(!done){clearRect(tc.x+8,tc.y+2,4);if(freeRect(tc.x+6,tc.y,4,4))mkBld('castle',tc.o,tc.x+6,tc.y,true)}}}
 if(m==='regicide'){for(const tc of blds.filter(b=>b.type==='tc')){const p=freeAround(tc);const k=mkUnit('king',tc.o,p.x,p.y);k.hp=uMaxHp(k);P[tc.o].king=k.id}}
 if(m==='hill'){const C=W/2;let best=null;for(let r=0;r<W/3&&!best;r++)for(let k=0;k<Math.max(1,r*8)&&!best;k++){const a=k/Math.max(1,r*8)*6.283;const x=Math.round(C+Math.cos(a)*r),y=Math.round(C+Math.sin(a)*r);if(x>3&&y>3&&x<W-4&&y<H-4&&ter[y*W+x]!==1&&ter[y*W+x]!==4)best=[x,y]}
  if(best){clearRect(best[0],best[1],4);for(let y=best[1]-3;y<=best[1]+3;y++)for(let x=best[0]-3;x<=best[0]+3;x++)if(ter[y*W+x]===4)ter[y*W+x]=0;S.hill={x:best[0]+.5,y:best[1]+.5,o:-1,t:0}}}
 placeRelics(starts)}
function hillTick(){const h=S.hill;if(!h)return;const cnt=new Array(P.length).fill(0);for(const u of units){if(u.gar||!isMil(u)&&ud(u).tag!=='kng')continue;if(Math.hypot(u.x-h.x,u.y-h.y)<5)cnt[u.o]++}
 const here=cnt.map((c,i)=>c?i:-1).filter(i=>i>=0);const tms=[...new Set(here.map(i=>P[i].team??i))];if(tms.length===1){const o=here.includes(0)?0:here[0];const same=h.o>=0&&(P[h.o].team??h.o)===(P[o].team??o);if(!same){h.o=o;h.t=0;if(myTeam(o))toast(o===0?'You hold the hill! Keep it for 5 minutes.':'Your ally holds the hill!','good');else toast(P[o].civN+' took the hill!','bad',{x:h.x,y:h.y})}else h.t+=1}
 h.contested=tms.length>1;if(h.o>=0&&h.t>=300&&P[h.o].alive)endGame(myTeam(h.o),myTeam(h.o)?'You held the hill for five minutes. The crown is yours.':P[h.o].civN+' held the hill for five minutes.')}
function modeDefeat(p){const m=vmode();if(m==='castle'&&S.t>3)return !blds.some(b=>b.o===p.i&&b.type==='castle');if(m==='regicide'&&p.king)return !ents.has(p.king);return false}
function aiMode(p,army,home){const m=vmode(),ai=p.ai;
 if(m==='hill'&&S.hill&&!peace()&&ai.t%5===0){const h=S.hill;if(h.o!==p.i||h.contested){const idle=army.filter(u=>!ai.waves.has(u.id)&&!(ai.raid||[]).includes(u.id)&&(!u.task||u.task.auto)&&ud(u).tag!=='sie');if(idle.length>=4+ai.diff*2)for(const u of idle){u.task={k:'amove',x:h.x+(Math.random()-.5)*5,y:h.y+(Math.random()-.5)*5};u.path=null}}else{const need=3+ai.diff*2,g=army.filter(u=>u.hillG&&!u.gar);for(const u of g)if(Math.hypot(u.x-h.x,u.y-h.y)>3.5&&(!u.task||u.task.auto||u.task.k==='move'&&Math.hypot(u.task.x-h.x,u.task.y-h.y)>4)){u.task={k:'amove',x:h.x+(Math.random()-.5)*4,y:h.y+(Math.random()-.5)*4};u.path=null}if(g.length<need){const c=army.filter(u=>!u.hillG&&!u.gar&&!ai.waves.has(u.id)&&!(ai.raid||[]).includes(u.id)&&ud(u).tag!=='sie'&&ud(u).tag!=='kng'&&!ud(u).air&&!ud(u).ship).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y));for(const u of c.slice(0,need-g.length)){u.hillG=1;u.task={k:'amove',x:h.x+(Math.random()-.5)*4,y:h.y+(Math.random()-.5)*4};u.path=null}}}}
 if(m==='regicide'&&p.king){const k=ents.get(p.king);if(k&&!k.gar){let near=false;for(const e of units)if(isEnemy(p.i,e.o)&&isMil(e)&&Math.hypot(e.x-k.x,e.y-k.y)<9){near=true;break}
   if(near){const tc=blds.find(b=>b.o===p.i&&(b.type==='castle'||b.type==='tc')&&b.built>=1&&b.gar.length<(B[b.type].gar||0));if(tc&&(!k.task||k.task.k!=='gar'))k.task={k:'gar',id:tc.id}}
   else if(!k.task&&Math.hypot(k.x-home.x,k.y-home.y)>6){k.task={k:'move',x:home.x+2,y:home.y+2};k.path=null}}}
 if(ai.t%5===0){const free=(S.relics||[]).filter(r=>!r.t&&!r.c);if(free.length&&blds.some(b=>b.o===p.i&&b.type==='temple'&&b.built>=1))for(const mk of units){if(mk.o!==p.i||mk.type!=='monk'||mk.gar||mk.task&&mk.task.k==='relic')continue;
   const mn=units.filter(u=>u.o===p.i&&u.type==='monk').length;const tp=blds.find(b=>b.o===p.i&&b.type==='temple'&&b.built>=1&&!b.queue.length);if(mn<2&&tp&&afford(p,U.monk.cost)&&unitOk(p,'monk',tp)){pay(p,U.monk.cost);tp.queue.push({u:'monk',p:0})}
   let br=null,bd=70;for(const r of free){if((S.relics||[]).some(q=>q!==r&&q.claim===mk.id))continue;const d=Math.hypot(r.x-mk.x,r.y-mk.y);if(d<bd){bd=d;br=r}}if(br){mk.task={k:'relic',rid:br.id};mk.path=null;br.claim=mk.id;break}}}}
/* relics */
function placeRelics(starts){S.relics=[];const n={s:4,m:6,l:8}[S.size]||6;let id=1;for(let g=0;g<4000&&S.relics.length<n;g++){const x=2+Math.floor(Math.random()*(W-4)),y=2+Math.floor(Math.random()*(H-4));const i=y*W+x;
 if(ter[i]===1||ter[i]===4||block[i]||occ[i])continue;if(starts.some(s=>Math.hypot(s[0]+2-x,s[1]+2-y)<18))continue;if(S.relics.some(r=>Math.hypot(r.x-x,r.y-y)<14))continue;if(S.hill&&Math.hypot(S.hill.x-x,S.hill.y-y)<6)continue;S.relics.push({id:id++,x:x+.5,y:y+.5,c:0,t:0})}}
function relicAt(w){for(const r of S.relics||[]){if(r.c||r.t)continue;if(Math.hypot(r.x-w.x,r.y-w.y)<.9)return r}return null}
function dropRelic(r,x,y){r.c=0;r.t=0;r.claim=0;const sp=spotsNear({x,y},1,0)[0]||{x,y};r.x=sp.x;r.y=sp.y}
function relicTick(){if(!S.relics)return;for(const r of S.relics){if(r.c&&!ents.has(r.c)){const u=r.lastPos||{x:r.x,y:r.y};dropRelic(r,u.x,u.y)}if(r.c){const u=ents.get(r.c);if(u){r.lastPos={x:u.x,y:u.y};r.x=u.x;r.y=u.y}}
 if(r.t){const b=ents.get(r.t);if(!b||b.dead){dropRelic(r,r.x,r.y);continue}{const g=isCath(b)?1:.5;P[b.o].res.gold+=g;P[b.o].st.gath+=g}}}}
function doRelic(u,t,dt){const r=(S.relics||[]).find(q=>q.id===t.rid);if(!r||r.t){u.task=null;return}
 if(!r.c){if(Math.hypot(r.x-u.x,r.y-u.y)<.8){r.c=u.id;r.claim=0;u.path=null;if(u.o===0)toast('Relic picked up. Take it to a monastery.','good')}else{if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;goPoint(u,r.x,r.y);if(!u.path.length&&u.partial){u.task=null;return}}step(u,dt);return}}
 if(r.c!==u.id){u.task=null;return}let tb=null,bd=1e9;for(const b of blds){if(b.o!==u.o||b.type!=='temple'||b.built<1)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;tb=b}}
 if(!tb){return}if(bd<=.9){r.c=0;r.t=tb.id;const c=ec(tb);r.x=c.x;r.y=c.y;u.task=null;u.path=null;if(u.o===0){toast('Relic stored in the monastery: +30 gold per minute.','good');sfx('ready')}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.5;pathRect(u,tb.x,tb.y,tb.x+tb.w-1,tb.y+tb.h-1,true)}step(u,dt)}
let relicSp=null;
function mkRelicSp(){const c=document.createElement('canvas');c.width=60;c.height=60;const g=c.getContext('2d');g.scale(3,3);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(10,16,8,2.6,0,0,7);g.fill();
 g.fillStyle='#8a5a20';g.fillRect(4,8,12,8);g.fillStyle='#e8c15a';g.fillRect(4,6,12,3);g.fillRect(4,8,1.5,8);g.fillRect(14.5,8,1.5,8);g.fillStyle='#fff6c8';g.fillRect(9,9,2,5.5);g.fillRect(7.5,10.5,5,1.8);g.strokeStyle='#3a2410';g.lineWidth=.6;g.strokeRect(4,6,12,10);return c}
function RELICS(cull){if(!S.relics)return;if(!relicSp)relicSp=mkRelicSp();const t=performance.now()/1000;for(const r of S.relics){if(r.t)continue;const i=(r.y|0)*W+(r.x|0);if(!r.c&&!explored[i]&&running)continue;let rx=r.x,ry=r.y;if(r.c){const u=ents.get(r.c);if(!u||(u.o!==0&&!vis[i]))continue;rx=u.x;ry=u.y}
  const p=PJ(rx,ry,r.c?34:0);if(!cull(p[0],p[1],40))continue;ctx.globalAlpha=.35+.2*Math.sin(t*3+r.id);ctx.fillStyle='#ffe58a';ctx.beginPath();ctx.ellipse(p[0],p[1]-6,13,8,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.drawImage(relicSp,p[0]-10,p[1]-17,20,20)}}
function HILL(cull){const h=S.hill;if(!h)return;const c=PJ(h.x,h.y,0);if(!cull(c[0],c[1],120))return;ctx.save();ctx.setLineDash([7,5]);ctx.lineWidth=2.2;ctx.strokeStyle=h.o>=0?PCOL[h.o]:'#e8dcc0';ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(c[0],c[1],5*HW*1.41,5*HH*1.41,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
 ctx.fillStyle='#8a857a';ctx.strokeStyle='#2a241c';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(c[0]-9,c[1]);ctx.lineTo(c[0]-5,c[1]-62);ctx.lineTo(c[0],c[1]-70);ctx.lineTo(c[0]+5,c[1]-62);ctx.lineTo(c[0]+9,c[1]);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#a8a296';ctx.beginPath();ctx.moveTo(c[0]-9,c[1]);ctx.lineTo(c[0]-5,c[1]-62);ctx.lineTo(c[0],c[1]-70);ctx.lineTo(c[0],c[1]+2);ctx.closePath();ctx.fill();
 ctx.fillStyle='#6a5a48';ctx.fillRect(c[0]-14,c[1]-3,28,6);const fp=[c[0],c[1]-70];ctx.strokeStyle='#2a1c10';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(fp[0],fp[1]);ctx.lineTo(fp[0],fp[1]-22);ctx.stroke();
 ctx.fillStyle=h.o>=0?PCOL[h.o]:'#e8dcc0';ctx.beginPath();ctx.moveTo(fp[0],fp[1]-22);ctx.quadraticCurveTo(fp[0]+9,fp[1]-20+Math.sin(performance.now()/200)*2,fp[0]+16,fp[1]-17);ctx.lineTo(fp[0],fp[1]-12);ctx.fill();
 if(h.o>=0){const left=Math.max(0,300-h.t);ctx.fillStyle='rgba(20,14,8,.85)';ctx.fillRect(c[0]-26,c[1]-112,52,16);ctx.fillStyle=PCOL[h.o];ctx.font='800 11px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0')+(h.contested?' ⚔':''),c[0],c[1]-100)}ctx.restore()}
/* history for the end-of-game graph */
function histTick(){if(!S.hist)S.hist=[];S.hist.push(P.map(p=>{let a=0,v=0;for(const u of units)if(u.o===p.i){if(ud(u).tag==='vil')v++;else if(isMil(u))a++}return[a,v,blds.filter(b=>b.o===p.i&&!B[b.type].wall).length,Math.floor(p.st.gath),p.phase]}))}
let chartK=0;
function drawChart(){const cv=$('#endChart');if(!cv||!S||!S.hist||S.hist.length<2){if(cv)cv.hidden=true;return}cv.hidden=false;const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth||320,h=150;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const H0=S.hist,n=H0.length;let mx=1;for(const row of H0)for(const v of row)mx=Math.max(mx,v[chartK]);g.fillStyle='#0006';g.fillRect(0,0,w,h);g.strokeStyle='#ffffff18';g.lineWidth=1;for(let k=1;k<4;k++){g.beginPath();g.moveTo(0,h*k/4);g.lineTo(w,h*k/4);g.stroke()}
 for(let o=0;o<P.length;o++){g.strokeStyle=PCOL[o];g.lineWidth=o===0?2.6:1.8;g.beginPath();H0.forEach((row,i)=>{const v=row[o]?row[o][chartK]:0;const x=6+(w-12)*i/(n-1),y=h-8-(h-20)*v/mx;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}
 g.fillStyle='#e8dcc0';g.font='700 11px Alegreya Sans,sans-serif';g.fillText('max '+mx,6,13);g.textAlign='right';g.fillText(Math.floor(S.t/60)+' min',w-6,h-3);chartAges(g,w,h,H0,n);document.querySelectorAll('#chartTabs [data-k]').forEach(b=>b.classList.toggle('on',+b.dataset.k===chartK))}
document.querySelectorAll('#chartTabs [data-k]').forEach(b=>b.onclick=()=>{chartK=+b.dataset.k;drawChart()});
/* achievements */
const ACH=[['win','First Crown','Win a game.'],['hard','Iron Crown','Win on Hard.'],['three','Against All Odds','Win against 3 rivals.'],['untouch','Untouchable','Win without losing a single building.'],['quick','Swift Conquest','Win in under 25 minutes.'],
 ['kingdom','Long Live the Kingdom','Reach the Kingdom phase.'],['renaissance','A New Age','Reach the Renaissance.'],['imperial','Empire Builder','Reach the Imperial phase.'],['industrial','Full Steam Ahead','Reach the Industrial phase.'],['greatwar','Over the Top','Reach the Great War phase.'],['worldwar','Total War','Reach the World War phase.'],['modern','The Present Day','Reach the Modern phase.'],['wonder','Wonder of the World','Finish building a Wonder.'],['relic3','Keeper of Relics','Hold 3 relics in your monasteries at once.'],['army100','Grand Army','Have 100 soldiers at once.'],
 ['walls50','Master Mason','Build 50 pieces of wall in one game.'],['hill','King of the Hill','Win a King of the Hill game.'],['regicide','God Save the King','Win a Regicide game.'],['castle','Last Castle Standing','Win a Last Castle game.'],['seasons','Through the Winter','Play through a full year of seasons.'],['tut','Squire','Finish the tutorial.']];
let achD={};try{achD=JSON.parse(localStorage.getItem('boc-ach')||'{}')}catch(e){}
function unlock(k){if(achD[k])return;achD[k]=Date.now();try{localStorage.setItem('boc-ach',JSON.stringify(achD))}catch(e){}const a=ACH.find(x=>x[0]===k);if(a){toast('🏆 Achievement: '+a[1],'good');sfx('ready')}}
function achTick(){if(!S||!running||S.demo||S.spectate)return;const p=P[0];const sa=(S.opts&&S.opts.startAge)|0;if(p.phase>=3&&sa<3)unlock('kingdom');if(p.phase>=4&&sa<4)unlock('renaissance');if(p.phase>=5&&sa<5)unlock('imperial');if(p.phase>=6&&sa<6)unlock('industrial');if(p.phase>=7&&sa<7)unlock('greatwar');if(p.phase>=8&&sa<8)unlock('worldwar');if(p.phase>=9&&sa<9)unlock('modern');if(blds.some(b=>b.o===0&&b.type==='wonder'&&b.built>=1))unlock('wonder');
 if((S.relics||[]).filter(r=>{const b=r.t&&ents.get(r.t);return b&&b.o===0}).length>=3)unlock('relic3');if(units.filter(u=>u.o===0&&isMil(u)).length>=100)unlock('army100');if((p.st.walls||0)>=50)unlock('walls50');if(seasonsOn()&&S.t>=SEAS_LEN*4)unlock('seasons')}
function achEnd(win){if(!win||S.demo||S.tut||S.spectate)return;unlock('win');if(S.diff>=2)unlock('hard');if((S.rivals||P.length-1)>=3)unlock('three');if(!(P[0].st.blost))unlock('untouch');if(S.t<25*60)unlock('quick');const m=vmode();if(m==='hill'||m==='regicide'||m==='castle')unlock(m)}
function showAch(){const n=ACH.filter(a=>achD[a[0]]).length;$('#achList').innerHTML=`<p class="sub">${n} of ${ACH.length} earned</p>`+ACH.map(a=>`<div class="ach ${achD[a[0]]?'got':''}"><b>${achD[a[0]]?'🏆':'🔒'} ${a[1]}</b><span>${a[2]}</span></div>`).join('');$('#achScr').hidden=false}
$('#achBtn').onclick=showAch;$('#achClose').onclick=()=>{$('#achScr').hidden=true};

/* ---------- allies: help, gifts and requests ---------- */
function aiAlly(p,army,home){const ai=p.ai;if(peace())return;
 const free=()=>army.filter(u=>!ai.waves.has(u.id)&&!(ai.raid||[]).includes(u.id)&&ud(u).tag!=='sie'&&(!u.task||u.task.auto||u.task.k==='move'));
 if(typeof lastAtk!=='undefined'&&lastAtk&&S.t-lastAtk.t<12&&ai.t>=(ai.helpT||0)){const fs=free();if(fs.length>=3){ai.helpT=ai.t+25;for(const u of fs){u.task={k:'amove',x:lastAtk.x+(Math.random()-.5)*4,y:lastAtk.y+(Math.random()-.5)*4};u.path=null}if(ai.t>=(ai.sayT||0)){ai.sayT=ai.t+60;toast(p.civN+': we are coming to help!','good',{x:lastAtk.x,y:lastAtk.y})}}}
 const rq=ai.req;if(rq&&ai.t<rq.until){if(!rq.sent){rq.sent=1;const fs=army.filter(u=>ud(u).tag!=='kng'&&!u.gar);for(const u of fs){u.task={k:'amove',x:rq.x+(Math.random()-.5)*5,y:rq.y+(Math.random()-.5)*5};u.path=null;ai.waves.add(u.id)}ai.waveN=ai.waves.size}}
 if(ai.t%60===0){const me=P[0];for(const r of R4){if(me.res[r]<80&&p.res[r]>600){const n=150;p.res[r]-=n;me.res[r]+=n;toast(`${p.civN} sent you ${n} ${r}.`,'good');break}}}}
function allyList(){return P.filter(p=>p.i&&myTeam(p.i)&&p.alive)}
function showAllies(){const al=allyList();
 $('#allyList').innerHTML=al.map(p=>`<div class="ach got"><b><i class="sw" style="background:${PCOL[p.i]}"></i>${p.civN}</b>${leaderCard(p)}<span>Food ${Math.floor(p.res.food)} · Wood ${Math.floor(p.res.wood)} · Stone ${Math.floor(p.res.stone)} · Gold ${Math.floor(p.res.gold)}</span>
  <div class="row wrap">${R4.map(r=>`<button class="seg1" data-gift="${p.i}:${r}">Send 100 ${r}</button>`).join('')}</div>
  <div class="row"><button class="seg1 on" data-req="${p.i}:attack">Attack where I'm looking</button><button class="seg1 on" data-req="${p.i}:defend">Defend my town</button></div></div>`).join('')+marriageSection()+prisonSection()+diploSection();bindDiplo();bindPrison();bindMarriage();
 $('#allyList').querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>{const [i,r]=b.dataset.gift.split(':');const me=P[0];if(me.res[r]<100){toast('Not enough '+r,'bad');return}me.res[r]-=100;P[+i].res[r]+=100;sfx('click');showAllies()});
 $('#allyList').querySelectorAll('[data-req]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.req.split(':');const p=P[+i];let x,y;
  if(k==='defend'){const tc=blds.find(q=>q.o===0&&(q.type==='tc'||q.type==='castle'));if(!tc){toast('You have no town to defend','bad');return}x=tc.x+tc.w/2;y=tc.y+tc.h/2}
  else{const c=toWorld(VW/2,VH/2);let best=null,bd=40;for(const q of blds){if(!isEnemy(0,q.o)||!explored[q.y*W+q.x])continue;const d=Math.hypot(q.x-c.x,q.y-c.y);if(d<bd){bd=d;best=q}}if(best){x=best.x+best.w/2;y=best.y+best.h/2}else{x=c.x;y=c.y}}
  p.ai.req={k,x,y,until:p.ai.t+120,sent:0};$('#allyScr').hidden=true;toast(`${p.civN}: ${k==='defend'?'marching to your town':'attacking'}!`,'good',{x,y});sfx('ackS')})}
$('#allyBtn').onclick=()=>{paused=true;showAllies();$('#allyScr').hidden=false};$('#allyClose').onclick=()=>{$('#allyScr').hidden=true;paused=false};

/* ---------- tech tree ---------- */
function showTree(){const ck=running&&P[0]?P[0].civ:SETUP.civ,p=running?P[0]:null,civ=CIVS[ck];const ph=n=>PHASE[n]||'';const st=(id)=>!p?'':p.techs.includes(id)?'<i class="ok">✓</i>':(p.phase>=TECH[id].ph&&(!TECH[id].req||p.techs.includes(TECH[id].req)))?'<i class="av">●</i>':'<i class="lk">🔒</i>';
 const chain=t=>{const out=[U[t].n];let cur=t,n=0;for(;n<4;n++){const nx=Object.keys(TECH).find(k=>TECH[k].upg&&TECH[k].upg.from===cur);if(!nx)break;cur=TECH[nx].upg.to;out.push(`${U[cur].n} <small>(${ph(TECH[nx].ph)})</small>`)}return out.join(' → ')};
 let h=`<p class="sub">${civ.n}: ${civ.bonus}</p>`;
 for(const k of Object.keys(B)){const d=B[k];if(!d.train&&!d.tech)continue;const us=(d.train||[]).map(t=>t==='UU'?civ.uu:t==='HERO'?civ.hero:t).filter(t=>U[t]);const ts=(d.tech||[]).filter(t=>TECH[t]);
  h+=`<div class="ach got"><b>${d.n} <small>(${ph(d.ph)})</small></b>`;if(us.length)h+=`<span>Trains: ${us.map(t=>U[t].uu?`<b>${U[t].n}</b> (unique)`:U[t].hero?`<b>${U[t].n}</b> (hero)`:chain(t)).join(' · ')}</span>`;
  if(ts.length)h+=`<span>Upgrades: ${ts.map(t=>`${st(t)}${TECH[t].n} <small>(${ph(TECH[t].ph)})</small>`).join(' · ')}</span>`;h+='</div>'}
 $('#treeList').innerHTML=h;$('#treeScr').hidden=false}
$('#treeBtn').onclick=showTree;$('#treeBtn2').onclick=showTree;$('#treeClose').onclick=()=>{$('#treeScr').hidden=true};

/* ---------- optional tutorial and scenario missions ---------- */
let missDone={};try{missDone=JSON.parse(localStorage.getItem('boc-missions')||'{}')}catch(e){}
function objBar(txt,sub){const b=$('#tutBar');document.body.classList.toggle('hasObj',!!txt);if(!txt){b.hidden=true;return}b.hidden=false;$('#tutTxt').innerHTML=txt;$('#tutSub').textContent=sub||''}
const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function launch(o,after){if(o.wild==null)o.wild=false;$('#title').hidden=true;$('#end').hidden=true;$('#missScr').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(o,false);after();$('#loading').hidden=true;beginPlay();storyTick(true)},30)}
/* tutorial */
const FINE=typeof matchMedia==='function'&&matchMedia('(pointer:fine)').matches&&!('ontouchstart' in window);
const TUT=[
 [FINE?'Welcome! Hold the <b>left mouse button</b> and drag to look around (W A S D also works), and turn the wheel to zoom.':'Welcome! Drag with one finger to look around, and pinch to zoom.','Move the view a little to continue.',s=>Math.hypot(cam.x-s.cx,cam.y-s.cy)>60||cam.z!==s.cz],
 ['Tap one of your <b>villagers</b> (the people in plain clothes) to select them.','',()=>sel.some(id=>{const e=ents.get(id);return e&&e.k==='u'&&ud(e).tag==='vil'})],
 ['Now tap the <b>red berry bushes</b> near your town center. Villagers gather food and carry it home.','',()=>units.some(u=>u.o===0&&u.task&&u.task.k==='gather'&&u.task.rt==='food')],
 ['Select another villager and tap a <b>tree</b> to chop wood.','',()=>units.some(u=>u.o===0&&u.task&&u.task.k==='gather'&&u.task.rt==='wood')],
 ['Tap your <b>Town Center</b> (the big building) and press <b>Villager</b> to train a new one.','More villagers means a faster economy.',()=>blds.some(b=>b.o===0&&b.type==='tc'&&b.queue.some(q=>q.u==='villager'))||P[0].st.trained>0],
 ['Select a villager, open <b>Economy</b> and build a <b>House</b>. Tap the ground, then press Place.','Houses raise your population limit.',()=>blds.some(b=>b.o===0&&b.type==='house')],
 ['Build a <b>Farmstead</b>, then a <b>Field</b> next to it.','Fields never run out, and a nearby farmstead makes them 15% better.',()=>blds.some(b=>b.o===0&&b.type==='field')],
 ['Open <b>Military</b> and build a <b>Barracks</b>.','',()=>blds.some(b=>b.o===0&&b.type==='barracks')],
 [(FINE?'Drag a box round your soldiers with the <b>right mouse button</b> (or tap the sword button on the left)':'Tap the <b>sword button</b> on the left to select your army')+', then tap <b>Patrol</b> or <b>Attack-move</b> and tap the map.','Hold the sword button to pick only idle soldiers.',()=>units.some(u=>u.o===0&&u.task&&(u.task.k==='patrol'||u.task.k==='amove'))],
 ['With soldiers selected, <b>hold the 1 button</b> under the minimap to save them as group 1. Tap 1 later to select them again.','',()=>S.groups&&S.groups[0]&&S.groups[0].length>0],
 ['Pick a <b>wall</b> or <b>palisade</b> in the Defense tab and <b>drag</b> along the ground to lay it.','Lift your finger and your villagers build it.',()=>blds.some(b=>b.o===0&&B[b.type].wall)],
 ['That\'s the basics! Grow to 5 buildings and research the <b>Town Phase</b> at your town center to unlock more.','Tap the Under attack button whenever it shows. The tutorial is done — keep playing or quit from the menu.',()=>false]];
function startTutorial(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:0,peace:30,vmode:'conquest',res:'std',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,tut:1},()=>{S.tut={i:0,cx:cam.x,cy:cam.y,cz:cam.z};S.tut.t0=0})}
/* missions */
const MISS=[
 {id:'hold',n:'Hold the Castle',d:'Your castle stands alone on the frontier. Waves of raiders, then rams and trebuchets, will come for 15 minutes. Train troops, man the walls and keep the castle standing.',start(){launch({civ:SETUP.civ,map:'highlands',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const foe=P[1];foe.ai=null;for(const u of units.slice())if(u.o===1)kill(u,null,true);for(const b of blds.slice())if(b.o===1)kill(b,null,true);foe.alive=true;
   const p=P[0];p.phase=1;recomputeMods(p);const tc=blds.find(b=>b.o===0&&b.type==='tc');fortressWalls(tc);S.vmode='castle';setupMode([[tc.x,tc.y]]);S.vmode='conquest';
   const cs=blds.find(b=>b.o===0&&b.type==='castle');for(let k=0;k<12;k++){const q=freeAround(cs||tc);mkUnit(k<6?'archer':'spear',0,q.x,q.y)}
   S.mission={id:'hold',end:15*60,wave:0,next:70,castle:cs?cs.id:0}})},
  tick(){const m=S.mission;const cs=ents.get(m.castle);if(!cs){endGame(false,'The castle has fallen.');return true}if(S.t>=m.end){missionWin('The raiders are broken. The frontier is safe.');return true}
   if(S.t>=m.next){m.wave++;m.next=S.t+Math.max(40,75-m.wave*3);spawnWave(m.wave,cs)}objBar(`<b>Hold the Castle</b> · ${fmt(m.end-S.t)} left`,`Wave ${m.wave} · next in ${fmt(m.next-S.t)}`);return true}},
 {id:'rebuild',n:'Rebuild the Village',d:'Raiders burned your village. With little left, grow back to 25 villagers and 8 houses and reach the Town Phase within 25 minutes.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:0,peace:8,vmode:'conquest',res:'low',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const p=P[0];const tc=blds.find(b=>b.o===0&&b.type==='tc');tc.hp=bMaxHp(tc)*.45;p.res.food=120;p.res.wood=80;let n=0;for(const u of units.slice())if(u.o===0&&ud(u).tag==='vil'&&++n>3)kill(u,null,true);
   for(let k=0;k<6;k++){const a=k/6*6.28;rubble.push({x:Math.round(tc.x+2+Math.cos(a)*7),y:Math.round(tc.y+2+Math.sin(a)*7),w:2,h:2,t:0})}S.mission={id:'rebuild',end:25*60}})},
  tick(){const m=S.mission,p=P[0];if(!blds.some(b=>b.o===0&&b.type==='tc')){endGame(false,'The town center fell.');return true}
   const v=units.filter(u=>u.o===0&&ud(u).tag==='vil').length,h=blds.filter(b=>b.o===0&&b.type==='house'&&b.built>=1).length;if(v>=25&&h>=8&&p.phase>=1){missionWin('The village lives again.');return true}
   if(S.t>=m.end){endGame(false,'Time ran out before the village recovered.');return true}const ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;
   objBar(`<b>Rebuild</b> · ${fmt(m.end-S.t)} left`,`${ck(v>=25,'Villagers '+v+'/25')}  ${ck(h>=8,'Houses '+h+'/8')}  ${ck(p.phase>=1,'Town Phase')}`);return false}},
 {id:'canyon',n:'Siege of the Red Canyon',d:'A Defender lord has walled himself in at the far end of the canyon. You start in the Town Phase with siege rams. Tear his walls down.',start(){launch({civ:SETUP.civ,map:'canyon',size:'s',rivals:1,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const foe=P[1];foe.ai.pers='turtle';foe.phase=1;recomputeMods(foe);const ftc=blds.find(b=>b.o===1&&b.type==='tc');fortressWalls(ftc);
   const p=P[0];p.phase=1;recomputeMods(p);const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<3;k++){const q=freeAround(tc);mkUnit('ram',0,q.x,q.y)}for(let k=0;k<6;k++){const q=freeAround(tc);mkUnit('militia',0,q.x,q.y)}
   S.mission={id:'canyon'}})},
  tick(){objBar('<b>Siege of the Red Canyon</b>','Destroy the walled town at the far end of the canyon. Rams break walls and gates.');return false}},
 {id:'line',n:'Hold the Line (Great War)',d:'1916. Your town sits behind trenches, barbed wire and machine guns. The enemy will throw infantry, then armoured cars and tanks at you for 12 minutes. Keep your town centre standing.',start(){launch({civ:SETUP.civ,map:'steppe',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:7,quick:1},()=>{
   const foe=P[1];foe.ai=null;for(const u of units.slice())if(u.o===1)kill(u,null,true);for(const b of blds.slice())if(b.o===1)kill(b,null,true);foe.alive=true;
   const tc=blds.find(b=>b.o===0&&b.type==='tc'),cx=tc.x+2,cy=tc.y+2;const ok=(x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return false;const i=y*W+x;return ter[i]===0&&!block[i]&&!occ[i]&&!resT[i]};
   for(let k=0;k<8;k++){const a=k/8*6.283;let x=0,y=0,f=0;for(const r of [12,13,11,14,10,9,15,8,7,6]){x=Math.round(cx+Math.cos(a)*r);y=Math.round(cy+Math.sin(a)*r);if(ok(x,y)){f=1;break}}if(f){const t=mkBld('trench',0,x,y,true);for(let j=0;j<4;j++){const u=mkUnit('infantry',0,x+.5,y+.5);u.gar=t.id;t.gar.push(u.id)}}}
   for(let k=0;k<96;k++){if(k%12>9)continue;const a=k/96*6.283,x=Math.round(cx+Math.cos(a)*16),y=Math.round(cy+Math.sin(a)*16);if(ok(x,y))mkBld('wire',0,x,y,true)}
   for(let k=0;k<4;k++){const q=freeAround(tc);mkUnit(k<2?'mgun':'howitzer',0,q.x,q.y)}for(const r of R4)P[0].res[r]+=600;calcPop(P[0]);
   S.mission={id:'line',end:12*60,wave:0,next:50,tc:tc.id}})},
  tick(){const m=S.mission;const tc=ents.get(m.tc);if(!tc){endGame(false,'The line broke and the town fell.');return true}if(S.t>=m.end){missionWin('The attack is spent. The line held.');return true}
   if(S.t>=m.next){m.wave++;m.next=S.t+Math.max(40,70-m.wave*3);spawnWave(m.wave,tc,m.wave<3?['infantry']:m.wave<6?['infantry','infantry','armcar']:['infantry','tank','infantry','armcar'])}objBar(`<b>Hold the Line</b> · ${fmt(m.end-S.t)} left`,`Wave ${m.wave} · next in ${fmt(m.next-S.t)} · soldiers in trenches shoot from cover`);return true}},
 {id:'drop',n:'Operation Skyfall (World War)',d:'1944. The enemy headquarters lies behind wire and minefields. You have an assault force, an airfield and transport planes: drop paratroopers behind the line and destroy the enemy town centre within 20 minutes.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:1,peace:3,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:8,quick:1},()=>{
   const foe=P[1];if(foe.ai)foe.ai.pers='turtle';for(const r of ['food','wood','gold'])foe.res[r]=Math.min(foe.res[r],900);foe.res.stone=Math.min(foe.res.stone,150);const ftc=blds.find(b=>b.o===1&&b.type==='tc'),cx=ftc.x+2,cy=ftc.y+2;const ok=(x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return false;const i=y*W+x;return ter[i]===0&&!block[i]&&!occ[i]&&!resT[i]};
   for(let k=0;k<96;k++){if(k%12>9)continue;const a=k/96*6.283,x=Math.round(cx+Math.cos(a)*15),y=Math.round(cy+Math.sin(a)*15);if(ok(x,y))mkBld('wire',1,x,y,true)}
   for(let k=0;k<14;k++){const a=k/14*6.283,x=Math.round(cx+Math.cos(a)*17),y=Math.round(cy+Math.sin(a)*17);if(ok(x,y))mkBld('minefield',1,x,y,true)}
   const af=blds.find(b=>b.o===0&&b.type==='airfield')||blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<2;k++){const q=freeAround(af);mkUnit('transport',0,q.x,q.y)}for(const [t,n] of [['infantry',14],['tank',5],['mgun',3],['howitzer',2],['bazooka',3]])for(let k=0;k<n;k++){const q=freeAround(af);mkUnit(t,0,q.x,q.y)}P[0].res.food+=1500;P[0].res.gold+=1200;calcPop(P[0]);for(let y=Math.max(0,cy-20);y<Math.min(H,cy+21);y++)for(let x=Math.max(0,cx-20);x<Math.min(W,cx+21);x++)if(Math.hypot(x-cx,y-cy)<=20)explored[y*W+x]=1;
   S.mission={id:'drop',end:20*60,tc:ftc.id}})},
  tick(){const m=S.mission;if(!ents.get(m.tc)){missionWin('The enemy headquarters is in ruins. The road to victory is open.');return true}if(S.t>=m.end){endGame(false,'The enemy dug in before you could break through.');return true}
   objBar(`<b>Operation Skyfall</b> · ${fmt(m.end-S.t)} left`,'Destroy the enemy town centre. Select a transport plane, fly it over the target and press Paradrop.');return false}},
 {id:'road',n:"The King's Road",d:"The King must reach the royal castle on the far side of the land. You have no town: only his escort of knights, swordsmen, crossbowmen and two monks. Bandits hold the road. If the King falls, all is lost.",start(){launch({civ:SETUP.civ,map:'mainland',size:'m',rivals:1,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const foe=P[1],p=P[0];foe.ai=null;const ftc=blds.find(b=>b.o===1&&b.type==='tc'),tc=blds.find(b=>b.o===0&&b.type==='tc');const sx=tc.x+2,sy=tc.y+2,dx=ftc.x,dy=ftc.y;
   for(const u of units.slice())if(u.o===1||u.o===0)kill(u,null,true);for(const b of blds.slice())if(b.o===1||b.o===0)kill(b,null,true);foe.alive=true;p.phase=2;recomputeMods(p);foe.phase=2;recomputeMods(foe);
   const cs=mkBld('castle',0,dx,dy,true);cs.hp=bMaxHp(cs);const lc=landAt(sx,sy),put=(o,list,x,y)=>{const sp=spotsNear({x,y},list.length+6,0).filter(q=>landAt(q.x,q.y)===lc);const out=[];list.forEach((t,k)=>{const q=sp[k%Math.max(1,sp.length)]||{x,y};const u=mkUnit(t,o,q.x,q.y);u.hp=uMaxHp(u);out.push(u)});return out};
   const esc=put(0,['king','knight','knight','knight','knight','champ','champ','champ','champ','champ','champ','xbow','xbow','xbow','xbow','xbow','xbow','monk','monk'],sx,sy);
   const L=Math.hypot(dx-sx,dy-sy)||1,nx=-(dy-sy)/L,ny=(dx-sx)/L;for(let k=1;k<=8;k++){const f=k/9+.04,side=(k%2?1:-1)*(2+(k%3)*2.5),x=clamp(Math.round(sx+(dx-sx)*f+nx*side),3,W-4),y=clamp(Math.round(sy+(dy-sy)*f+ny*side),3,H-4);
    put(1,k<4?['militia','militia','spear','spear','archer','archer','militia']:k<7?['militia','militia','spear','spear','archer','archer','xbow','scout','scout']:['champ','champ','spear','spear','spear','xbow','xbow','archer','archer','knight','knight'],x,y)}
   for(const r of R4)p.res[r]=0;calcPop(p);calcPop(foe);centerOn(sx,sy);S.mission={id:'road',king:esc[0].id,castle:cs.id,end:15*60,sx,sy,next:70,wave:0}})},
  tick(){const m=S.mission,k=ents.get(m.king),cs=ents.get(m.castle);if(!k){endGame(false,'The King is dead. The realm is lost.');return true}if(!cs){endGame(false,'The royal castle has fallen.');return true}
   const d=Math.hypot(k.x-cs.x-2,k.y-cs.y-2);if(d<5.5){missionWin('The King rides through the castle gate. Long live the King!');return true}if(S.t>=m.end){endGame(false,'Night fell with the King still on the road.');return true}
   /* riders come up the road behind him: no time to dawdle */if(S.t>=m.next){m.wave++;m.next=S.t+80;const n=2+m.wave,sp=spotsNear({x:m.sx,y:m.sy},n,0);for(let j=0;j<n;j++){const q=sp[j%Math.max(1,sp.length)]||{x:m.sx,y:m.sy};const u=mkUnit(j%3===2?'knight':'scout',1,q.x,q.y);u.hp=uMaxHp(u);u.task={k:'atk',id:k.id}}toast('Riders on the road behind us! Keep the King moving.','bad',{x:m.sx,y:m.sy});sfx('horn')}
   objBar(`<b>The King's Road</b> · ${fmt(m.end-S.t)} left`,`Bring the King to the castle: ${Math.round(d)} tiles to go · escort ${units.filter(u=>u.o===0).length-1} · monks heal the wounded`);return true}},
 {id:'rails',n:'The Iron Road (Industrial)',d:'The age of steam. Build a Railway Station, lay track to a second station as far away as you can, and run goods trains. Earn 1,500 gold from your trains within 20 minutes. Your rival leaves you in peace for now.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:0,peace:25,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:6,quick:1},()=>{
   const p=P[0];for(const t of ['caravan','banking','jointstock','railways'])if(p.techs.indexOf(t)<0)p.techs.push(t);recomputeMods(p);p.res.wood+=1500;p.res.stone+=800;p.res.gold+=400;p.st.rail=0;S.mission={id:'rails',end:20*60,goal:1500}})},
  tick(){const m=S.mission,p=P[0];if(!blds.some(b=>b.o===0&&(b.type==='tc'||b.type==='castle'))){endGame(false,'Your town fell.');return true}const g=Math.round(p.st.rail||0);if(g>=m.goal){missionWin('The line pays for itself. Steam has changed the world.');return true}if(S.t>=m.end){endGame(false,'The railway company went bankrupt before the line paid.');return true}
   const sts=blds.filter(b=>b.o===0&&b.type==='station'&&b.built>=1),linked=sts.some(b=>railLinks(b).length>0),tr=units.some(u=>u.o===0&&u.type==='train'&&!(u.rt&&u.rt.troop)),ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;
   objBar(`<b>The Iron Road</b> · ${fmt(m.end-S.t)} left · train gold ${g}/${m.goal}`,`${ck(sts.length>=2,'Two stations (Economy tab)')}  ${ck(linked,'Joined by railway track')}  ${ck(tr,'Goods train (build at a station)')}`);return false}},
 {id:'beach',n:'Operation Breakwater (World War)',d:'1944. The enemy holds an island fortress: bunkers, barbed wire and minefields on every approach. Load your army into the transport ships, land it, send the Combat Engineers ahead to lift the mines, and destroy the enemy town centre within 25 minutes. Enemy submarines are about: keep your destroyer close.',start(){launch({civ:SETUP.civ,map:'fourcorners',size:'s',rivals:1,diff:1,peace:2,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:8,quick:1},()=>{
   const foe=P[1],p=P[0];/* a fixed garrison: the island does not rebuild */foe.ai=null;const ftc=blds.find(b=>b.o===1&&b.type==='tc'),tc=blds.find(b=>b.o===0&&b.type==='tc'),cx=ftc.x+2,cy=ftc.y+2;const ok=(x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return false;const i=y*W+x;return ter[i]===0&&!block[i]&&!occ[i]&&!resT[i]};
   for(let k=0;k<96;k++){if(k%12>9)continue;const a=k/96*6.283,x=Math.round(cx+Math.cos(a)*14),y=Math.round(cy+Math.sin(a)*14);if(ok(x,y))mkBld('wire',1,x,y,true)}
   for(let k=0;k<18;k++){const a=k/18*6.283,x=Math.round(cx+Math.cos(a)*16.5),y=Math.round(cy+Math.sin(a)*16.5);if(ok(x,y))mkBld('minefield',1,x,y,true)}
   for(let k=0;k<6;k++){const a=(k+.5)/6*6.283;for(const r of [11,12,10,13,9,8]){const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);if(ok(x,y)){const b=mkBld('bunker',1,x,y,true);b.hp=bMaxHp(b);break}}}
   {const gs=spotsNear({x:cx,y:cy+4},40,0);['mgun','mgun','mgun','bazooka','bazooka','tank','tank'].concat(Array(14).fill('infantry')).forEach((t,k)=>{const q=gs[(k*2)%Math.max(1,gs.length)];if(!q||!U[t])return;const u=mkUnit(t,1,q.x,q.y);u.hp=uMaxHp(u)})}
   const land=spotsNear({x:tc.x+2,y:tc.y+6},40,0);['engineer','engineer','engineer','engineer','bazooka','bazooka','bazooka','bazooka','mgun','mgun','tank','tank','tank'].concat(Array(18).fill('infantry')).forEach((t,k)=>{if(!U[t])return;const q=land[k%land.length];const u=mkUnit(t,0,q.x,q.y);u.hp=uMaxHp(u)});
   const sh=openShore(tc.x+2,tc.y+2,40)||{x:tc.x+2,y:tc.y+2},fsh=openShore(cx,cy,40);const sea=seaSpots(sh,12);['cog','cog','cog','cog','dreadnought','dreadnought','destroyer','submarine'].forEach((t,k)=>{const q=sea[k%Math.max(1,sea.length)];if(!q)return;const u=mkUnit(t,0,q.x,q.y);u.hp=uMaxHp(u)});
   if(fsh){const fs=seaSpots(fsh,8);['submarine','submarine','ironclad'].forEach((t,k)=>{const q=fs[(k*2)%Math.max(1,fs.length)];if(!q)return;const u=mkUnit(t,1,q.x,q.y);u.hp=uMaxHp(u)})}
   p.res.food+=1200;p.res.gold+=1200;p.res.oil=(p.res.oil||0)+300;calcPop(p);calcPop(foe);for(let y=Math.max(0,cy-19);y<Math.min(H,cy+20);y++)for(let x=Math.max(0,cx-19);x<Math.min(W,cx+20);x++)if(Math.hypot(x-cx,y-cy)<=19)explored[y*W+x]=1;
   S.mission={id:'beach',end:25*60,tc:ftc.id}})},
  tick(){const m=S.mission;if(!ents.get(m.tc)){missionWin('The fortress has fallen. The beachhead is secure.');return true}if(!blds.some(b=>b.o===0&&(b.type==='tc'||b.type==='castle'))){endGame(false,'Your own base fell while the army was away.');return true}if(S.t>=m.end){endGame(false,'The landing stalled on the beach.');return true}
   objBar(`<b>Operation Breakwater</b> · ${fmt(m.end-S.t)} left`,'Destroy the enemy town centre. Select soldiers and tap a transport ship to board; tap the far shore to land. Engineers find and lift mines.');return true}},
 {id:'space',n:'The Space Race (Modern)',d:'Two modern nations, one prize. Build the Space Programme (Economy tab), then guard the rocket through its ten-minute countdown. Your rival starts its own a few minutes in. The first rocket to lift off wins, and wrecking the other launch site is allowed.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:2,peace:5,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:9,quick:1},()=>{S.wonderWin=true;S.mission={id:'space'}})},
  tick(){ /* the ordinary wonder rules decide it: a finished rocket must stand for its ten-minute countdown, and either side can knock the other's down */const up=x=>x&&x.built>=1&&S.t-x.wonderT>=600+LIFT-1.5;if(up(blds.find(b=>b.o===0&&b.type==='wonder'))){missionWin('Lift-off! Your rocket reaches orbit first and the world watches.');return true}if(up(blds.find(b=>b.o!==0&&b.type==='wonder'))){endGame(false,'Your rival reached orbit first.');return true}
   const w=blds.find(b=>b.o===0&&b.type==='wonder'),e=blds.find(b=>b.o!==0&&b.type==='wonder');const st=x=>!x?'not started':x.built<1?'building '+Math.floor(x.built*100)+'%':(l=>'launch in '+Math.floor(l/60)+':'+String(Math.floor(l%60)).padStart(2,'0'))(Math.max(0,600-(S.t-x.wonderT)));objBar('<b>The Space Race</b>',`Your rocket: ${st(w)} · Rival: ${st(e)}`);return false}}];
function missionWin(msg){const m=S.mission;missDone[m.id]=1;try{localStorage.setItem('boc-missions',JSON.stringify(missDone))}catch(e){}endGame(true,msg)}
function spawnWave(n,cs,pl){const c=ec(cs);let sx=0,sy=0,bd=-1;for(let k=0;k<12;k++){const a=Math.random()*6.283;const x=clamp(Math.round(c.x+Math.cos(a)*W*.45),2,W-3),y=clamp(Math.round(c.y+Math.sin(a)*W*.45),2,H-3);const d=Math.hypot(x-c.x,y-c.y);if(passXY(x,y,1,0)&&d>bd){bd=d;sx=x;sy=y}}
 const count=(pl?7:4)+Math.round(n*(pl?4:2.5)),pool=pl?pl:n<3?['militia','spear','archer']:n<6?['militia','spear','archer','scout','xbow']:['champ','knight','xbow','archer','spear'];
 for(let k=0;k<count;k++){const sp=spotsNear({x:sx+.5,y:sy+.5},count,0)[k]||{x:sx+.5,y:sy+.5};const u=mkUnit(pool[k%pool.length],1,sp.x,sp.y);u.hp=uMaxHp(u);u.task={k:'amove',x:c.x,y:c.y}}
 if(n>=4&&!pl){const nr=n>=9?3:n>=6?2:1;const sps=spotsNear({x:sx+.5,y:sy+.5},nr,0);for(const sp of sps){const r=mkUnit(n>=9?'treb':'ram',1,sp.x,sp.y);r.hp=uMaxHp(r);r.task={k:'atk',id:cs.id}}}
 toast(`Wave ${n}: ${count} ${pl?'enemy soldiers':'raiders'} are coming!`,'bad',{x:sx,y:sy});sfx('horn')}
/* called each second; returns true when the mission handles win and loss itself */
function storyTick(force){if(!S||(!running&&!force))return false;if(S.mission){const M=MISS.find(m=>m.id===S.mission.id);return M?M.tick():false}
 if(S.tut){const st=TUT[S.tut.i];if(!st){objBar(null);return false}if(st[2](S.tut)){S.tut.i++;sfx('ready');if(S.tut.i===TUT.length-1)unlock('tut');S.tut.cx=cam.x;S.tut.cy=cam.y;S.tut.cz=cam.z}const cur=TUT[S.tut.i];if(cur)objBar(`<b>Tutorial ${S.tut.i+1}/${TUT.length}</b> · ${cur[0]}`,cur[1]);return false}
 objBar(null);return false}
$('#tutSkip').onclick=()=>{if(S&&S.tut){S.tut=null;objBar(null);toast('Tutorial closed. Have fun!')}else if(S&&S.mission){$('#tutBar').classList.toggle('mini')}};
function showMissions(){$('#missList').innerHTML=MISS.filter(m=>!m.camp).map((m,i)=>`<div class="ach ${missDone[m.id]?'got':''}"><b>${missDone[m.id]?'✅':'⚔'} ${m.n} ${starTxt(m.id)}</b><span>${m.d}</span><button class="big" data-mi="${m.id}" style="margin-top:6px">Play</button></div>`).join('');$('#missScr').hidden=false;
 $('#missList').querySelectorAll('[data-mi]').forEach(b=>b.onclick=()=>MISS.find(m=>m.id===b.dataset.mi).start())}
$('#missBtn').onclick=showMissions;$('#missClose').onclick=()=>{$('#missScr').hidden=true};$('#tutBtn').onclick=startTutorial;try{if(!localStorage.getItem('boc-ach')&&!localStorage.getItem('boc-career'))$('#tutBtn').classList.add('hint')}catch(e){}

/* ---------- save slots ---------- */
const SLOTS=[['boc-save2','Autosave'],['boc-slot1','Slot 1'],['boc-slot2','Slot 2'],['boc-slot3','Slot 3']];
function slotMeta(key){try{const s=localStorage.getItem(key);if(!s)return null;const i=s.indexOf('"meta":');if(i<0)return {};const j=s.indexOf('}',i);return JSON.parse(s.slice(i+7,j+1))}catch(e){return null}}
function slotTxt(m){if(!m)return 'Empty';if(!m.civ)return 'Saved game';const d=new Date(m.when||0);return `${m.civ} · ${m.map} · ${m.phase||''} · ${Math.floor((m.t||0)/60)} min · ${d.toLocaleDateString()} ${d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}`}
function showSlots(mode){const list=mode==='save'?SLOTS.slice(1):SLOTS;$('#slotTitle').textContent=mode==='save'?'Save game':'Load game';
 $('#slotList').innerHTML=list.map(([k,n])=>{const m=slotMeta(k);return `<div class="ach ${m?'got':''}"><b>${n}</b><span>${slotTxt(m)}</span><div class="row">${mode==='save'?`<button class="seg1 on" data-sv="${k}">Save here</button>`:m?`<button class="seg1 on" data-ld="${k}">Load</button>`:''}${m&&k!=='boc-save2'?`<button class="seg1" data-del="${k}">Delete</button>`:''}</div></div>`}).join('');
 $('#slotList').querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{if(save(b.dataset.sv)){toast('Game saved to '+SLOTS.find(s=>s[0]===b.dataset.sv)[1],'good');showSlots('save')}});
 $('#slotList').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{try{localStorage.removeItem(b.dataset.del)}catch(e){}showSlots(mode)});
 $('#slotList').querySelectorAll('[data-ld]').forEach(b=>b.onclick=()=>{$('#slotScr').hidden=true;$('#loading').hidden=false;setTimeout(()=>{const ok=load(b.dataset.ld);$('#loading').hidden=true;if(ok){$('#title').hidden=true;$('#pause').hidden=true;beginPlay();toast('Game loaded.','good')}else toast('That save could not be loaded','bad')},30)});
 $('#slotScr').hidden=false}
$('#saveSlotBtn').onclick=()=>showSlots('save');$('#loadBtn').onclick=()=>showSlots('load');$('#slotClose').onclick=()=>{$('#slotScr').hidden=true};
/* ---------- settings ---------- */
const SETS={ui:'normal',hand:'right',gfx:2,vib:1,voice:1,adv:1,msg:'small'};try{Object.assign(SETS,JSON.parse(localStorage.getItem('boc-settings')||'{}'))}catch(e){}
function applySets(){document.body.classList.toggle('bigui',SETS.ui==='big');document.body.classList.toggle('lefty',SETS.hand==='left');document.body.classList.toggle('msgS',SETS.msg!=='big');try{localStorage.setItem('boc-settings',JSON.stringify(SETS))}catch(e){}if(typeof resize==='function')resize()}
function showSets(){const row=(k,opts)=>`<div class="seg wrap">${opts.map(([v,n])=>`<button data-set="${k}:${v}" class="${String(SETS[k])===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 $('#setList').innerHTML=`<h3>Button size</h3>${row('ui',[['normal','Normal'],['big','Large']])}<h3>Layout</h3>${row('hand',[['right','Right-handed'],['left','Left-handed']])}<h3>Graphics</h3>${row('gfx',[[2,'High'],[1,'Balanced'],[0,'Battery saver']])}<p class="sub">Battery saver lowers resolution and turns off ground detail, smoke, birds and rain.</p><h3>Messages</h3>${row('msg',[['small','Small, in the corner'],['warn','Warnings only'],['off','Off'],['big','Large, centre']])}<p class="sub">Small keeps news in a quiet list at the lower left, off the battlefield. Warnings only hides everything except trouble (attacks, shortages). Off shows nothing while you play; the Under attack button still appears.</p><h3>Vibration</h3>${row('vib',[[1,'On'],[0,'Off']])}<h3>Advisors</h3>${row('adv',[[1,'On'],[0,'Off']])}<h3>Unit voices</h3>${row('voice',[[1,'On'],[0,'Off']])}<p class="sub">Units answer in their civilization's language, using your phone's built-in voices.</p>`;
 $('#setList').insertAdjacentHTML('beforeend',backupRow());backupWire();$('#setList').querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.set.split(':');SETS[k]=k==='gfx'||k==='vib'||k==='voice'||k==='adv'?+v:v;applySets();showSets()});$('#setScr').hidden=false}
$('#setBtn').onclick=showSets;$('#setBtn2').onclick=showSets;$('#setClose').onclick=()=>{$('#setScr').hidden=true};applySets();
/* ---------- map editor ---------- */
let edTool='grass',edBrush=1,edDirty=0,edStroke=null;let edMirror=false,edUndo=[];
function edPush(){edUndo.push({ter:ter.slice(),el:elevL.slice(),rt:resT.slice(),ra:resA.slice(),bl:block.slice(),tk:treeK.slice(),cl:cliffM?cliffM.slice():null,st:S.edStarts.map(s=>s.slice())});if(edUndo.length>12)edUndo.shift()}
function edUndoGo(){const u=edUndo.pop();if(!u){toast('Nothing to undo.');return}ter.set(u.ter);elevL.set(u.el);resT.set(u.rt);resA.set(u.ra);block.set(u.bl);treeK.set(u.tk);if(u.cl&&cliffM)cliffM.set(u.cl);S.edStarts=u.st;edDirty=performance.now()-400;edUI()}

const rle=s=>{let o='',i=0;while(i<s.length){let j=i;while(j<s.length&&s[j]===s[i]&&j-i<1295)j++;o+=s[i]+(j-i).toString(36).padStart(2,'0');i=j}return o};
const unrle=s=>{let o='';for(let i=0;i<s.length;i+=3)o+=s[i].repeat(parseInt(s.slice(i+1,i+3),36));return o};
const encA=a=>{let s='';for(let i=0;i<a.length;i++)s+=a[i].toString(36);return s};
function myMaps(){try{return JSON.parse(localStorage.getItem('boc-maps')||'{}')}catch(e){return {}}}
function regMaps(){for(const k of Object.keys(MAPS))if(k.startsWith('custom:'))delete MAPS[k];const mm=myMaps();for(const n in mm)MAPS['custom:'+n]={n:n+' ★',d:'Your own map, made in the editor.',biome:mm[n].biome||'temp'}}
function edSnapshot(){return {v:1,W,biome:S.biome,seed:S.seed,starts:S.edStarts,ter:rle(encA(ter)),el:rle(encA(elevL)),rt:rle(encA(resT))}}
function startEditor(data){$('#title').hidden=true;$('#edScr').hidden=true;const w=data?data.W:SIZES[$('#edSize').dataset.v||'m'];alloc(w,w);
 S={editor:true,t:0,tick:0,nid:1,seed:data?data.seed:Math.floor(Math.random()*1e9),speed:1,diff:1,peace:0,biome:data?data.biome:($('#edBiome').dataset.v||'temp'),opts:{},edStarts:data?data.starts.slice():[],edName:data?data.name:($('#edName').value.trim()||'My map')};
 P=[];units=[];blds=[];animals=[];ents=new Map();projs=[];rubble=[];fx.length=0;
 if(data){const t=unrle(data.ter),e=unrle(data.el),r=unrle(data.rt);for(let i=0;i<N;i++){ter[i]=parseInt(t[i],36);elevL[i]=+e[i];const rt=parseInt(r[i],36);if(rt)edSetRes(i%W,(i/W)|0,rt)}}
 if(!data){const base=$('#edBase')?$('#edBase').dataset.v:'blank';if(base&&base!=='blank'&&MAPS[base]){const bio=S.biome;let st=null;try{st=genMap(S.seed,base,$('#edSize').dataset.v||'m',2)}catch(err){st=null}S.biome=MAPS[base].biome||bio;animals=[];units=[];blds=[];ents=new Map();S.edStarts=Array.isArray(st)?st.slice(0,4).map(s=>[clamp(Math.round((s.x!=null?s.x:s[0])-2),2,W-7),clamp(Math.round((s.y!=null?s.y:s[1])-2),2,H-7)]):[]}}edUndo=[];
 explored.fill(1);vis.fill(1);renderGround(S.seed);cam.z=.6;centerOn(W/2,H/2);running=false;$('#hud').hidden=true;$('#edBar').hidden=false;edUI()}
function edSetRes(x,y,t){const i=y*W+x;if(t===5?ter[i]!==1:(ter[i]===1||ter[i]===4))return;resT[i]=t;resA[i]=RAMT[t];block[i]=1;if(t===1){const h=(i*2654435761)>>>0;treeK[i]=S.biome==='desert'?6+h%3:S.biome==='snow'?9+h%3:h%6}}
function edClearRes(i){resT[i]=0;resA[i]=0;block[i]=0}
function edPaint(w,mir){if(!mir&&(!edStroke||!edStroke.size))edPush();if(edMirror&&!mir&&edTool!=='start')edPaint({x:W-1-Math.floor(w.x)+.5,y:H-1-Math.floor(w.y)+.5},1);const r=edBrush-1,cx=Math.floor(w.x),cy=Math.floor(w.y);
 if(edTool==='start'){const k=S.edStarts.findIndex(s=>Math.abs(s[0]+2-cx)<3&&Math.abs(s[1]+2-cy)<3);if(k>=0)S.edStarts.splice(k,1);else if(S.edStarts.length<4)S.edStarts.push([clamp(cx-2,2,W-7),clamp(cy-2,2,H-7)]);else toast('Up to 4 starting spots. Tap one to remove it.','bad');edUI();return}
 for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(x<1||y<1||x>=W-1||y>=H-1||Math.hypot(x-cx,y-cy)>r+.5)continue;const i=y*W+x;if(edStroke){if(edStroke.has(i))continue;edStroke.add(i)}
  if(edTool==='grass'){ter[i]=0;cliffM[i]=0}else if(edTool==='water'){ter[i]=1;edClearRes(i);elevL[i]=0}else if(edTool==='shallow'){ter[i]=2;edClearRes(i)}else if(edTool==='sand'){if(ter[i]!==1)ter[i]=3}else if(edTool==='rock'){ter[i]=4;edClearRes(i)}
  else if(edTool==='forest')edSetRes(x,y,1);else if(edTool==='gold')edSetRes(x,y,2);else if(edTool==='stone')edSetRes(x,y,3);else if(edTool==='berry')edSetRes(x,y,4);else if(edTool==='fish')edSetRes(x,y,5);else if(edTool==='iron')edSetRes(x,y,6);else if(edTool==='erase')edClearRes(i);
  else if(edTool==='up'){if(ter[i]!==1)elevL[i]=Math.min(2,elevL[i]+1)}else if(edTool==='down')elevL[i]=Math.max(0,elevL[i]-1)}
 edDirty=performance.now()}
function edTick(){if(S&&S.editor&&edDirty&&performance.now()-edDirty>350&&!edStroke){edDirty=0;renderGround(S.seed)}}
function ED_OVERLAY(){if(!S||!S.editor)return;ctx.save();if(edStroke&&edStroke.size){ctx.fillStyle='rgba(255,230,120,.25)';for(const i of edStroke){const x=i%W,y=(i/W)|0;footprint(ctx,x,y,1,1);ctx.fill()}}
 S.edStarts.forEach((s,k)=>{footprint(ctx,s[0],s[1],4,4);ctx.fillStyle='rgba(60,140,255,.25)';ctx.fill();ctx.strokeStyle=PCOL[k]||'#fff';ctx.lineWidth=3;ctx.stroke();const c=PJ(s[0]+2,s[1]+2,0);ctx.fillStyle='#fff';ctx.font='900 22px Cinzel,serif';ctx.textAlign='center';ctx.fillText(k+1,c[0],c[1]+8)});ctx.restore()}
const ED_TOOLS=[['grass','Grass'],['water','Water'],['shallow','Shallows'],['sand','Sand'],['rock','Rock'],['forest','Forest'],['gold','Gold'],['stone','Stone'],['berry','Berries'],['fish','Fish'],['iron','Iron'],['erase','Clear'],['up','Hill +'],['down','Hill −'],['start','Start spot']];
function edUI(){$('#edTools').innerHTML=ED_TOOLS.map(([k,n])=>`<button data-t="${k}" class="${edTool===k?'on':''}">${n}</button>`).join('')+`<span class="sep"></span>`+[1,2,3].map(b=>`<button data-b="${b}" class="${edBrush===b?'on':''}">${['Small','Medium','Big'][b-1]}</button>`).join('')+`<span class="sep"></span><button data-mir class="${edMirror?'on':''}">Mirror</button><button data-undo>Undo</button>`;
 $('#edInfo').textContent=`${S.edName} · ${S.edStarts.length}/4 start spots`;$('#edTools').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{edTool=b.dataset.t;edUI()});$('#edTools').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{edBrush=+b.dataset.b;edUI()});$('#edTools').querySelector('[data-mir]').onclick=()=>{edMirror=!edMirror;if(edMirror)toast('Mirror on: everything you paint is copied to the opposite corner, for a fair two-player map.');edUI()};$('#edTools').querySelector('[data-undo]').onclick=edUndoGo}
function edSave(q){if(S.edStarts.length<2){toast('Place at least 2 start spots first.','bad');return false}const mm=myMaps();mm[S.edName]=Object.assign(edSnapshot(),{name:S.edName});try{localStorage.setItem('boc-maps',JSON.stringify(mm))}catch(e){toast('Not enough space to save the map.','bad');return false}regMaps();if(!q)toast('Map saved: '+S.edName,'good');return true}
$('#edSave').onclick=()=>edSave();
$('#edPlay').onclick=()=>{if(!edSave(1))return;SETUP.map='custom:'+S.edName;SETUP.rivals=Math.min(SETUP.rivals,S.edStarts.length-1-(SETUP.allies||0))||1;saveSetup();$('#edBar').hidden=true;startGame()};
$('#edShare').onclick=()=>{if(S.edStarts.length<2){toast('Place at least 2 start spots first.','bad');return}const code='BOC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign(edSnapshot(),{name:S.edName})))));
 const done=()=>toast('Map code copied. Paste it to a friend; they import it from Map editor.','good');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done,()=>{prompt('Copy this map code:',code)});else prompt('Copy this map code:',code)};
$('#edExit').onclick=()=>{$('#edBar').hidden=true;showTitle()};
function showEdSetup(){const mm=myMaps();$('#edMaps').innerHTML=Object.keys(mm).length?Object.keys(mm).map(n=>`<div class="ach got"><b>${n}</b><span>${mm[n].W}×${mm[n].W} · ${(mm[n].starts||[]).length} start spots</span><div class="row"><button class="seg1 on" data-ed="${n}">Edit</button><button class="seg1" data-mdel="${n}">Delete</button></div></div>`).join(''):'<p class="sub">No maps yet.</p>';
 $('#edMaps').querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>startEditor(myMaps()[b.dataset.ed]));$('#edMaps').querySelectorAll('[data-mdel]').forEach(b=>b.onclick=()=>{const m=myMaps();delete m[b.dataset.mdel];try{localStorage.setItem('boc-maps',JSON.stringify(m))}catch(e){}regMaps();showEdSetup()});$('#edScr').hidden=false}
for(const id of ['edSize','edBiome','edBase'])document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#'+id).dataset.v=b.dataset.v});
$('#edBtn').onclick=showEdSetup;$('#edNew').onclick=()=>startEditor(null);$('#edClose').onclick=()=>{$('#edScr').hidden=true};
$('#edImport').onclick=()=>{const code=($('#edCode').value||'').trim();try{if(!code.startsWith('BOC1:'))throw 0;const d=JSON.parse(decodeURIComponent(escape(atob(code.slice(5)))));if(!d.ter||!d.W)throw 0;const mm=myMaps();let n=d.name||'Imported map';while(mm[n])n+=' 2';d.name=n;mm[n]=d;localStorage.setItem('boc-maps',JSON.stringify(mm));regMaps();toast('Imported '+n,'good');$('#edCode').value='';showEdSetup()}catch(e){toast('That map code did not work.','bad')}};
/* custom maps in a real game */
function customGen(name,np,seed){const d=myMaps()[name];if(!d)return genMap(seed,'mainland','m',np);alloc(d.W,d.W);S.biome=d.biome||'temp';rnd=mulberry(seed);
 const t=unrle(d.ter),e=unrle(d.el),r=unrle(d.rt);for(let i=0;i<N;i++){ter[i]=parseInt(t[i],36);elevL[i]=+e[i];const rt=parseInt(r[i],36);if(rt)edSetRes(i%W,(i/W)|0,rt)}
 const starts=d.starts.slice(0,np).map(s=>s.slice());while(starts.length<np){let best=null,bd=-1;for(let g=0;g<400;g++){const x=4+Math.floor(rnd()*(W-12)),y=4+Math.floor(rnd()*(H-12));if(ter[y*W+x]===1||ter[y*W+x]===4)continue;const m=Math.min(...starts.map(s=>Math.hypot(s[0]-x,s[1]-y)));if(m>bd){bd=m;best=[x,y]}}starts.push(best||[W/2,H/2])}
 for(const s of starts){for(let y=s[1]-2;y<s[1]+7;y++)for(let x=s[0]-2;x<s[0]+7;x++){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4)ter[i]=0;edClearRes(i)}
  const near=k=>{for(let y=s[1]-10;y<s[1]+14;y++)for(let x=s[0]-10;x<s[0]+14;x++)if(x>0&&y>0&&x<W&&y<H&&resT[y*W+x]===k)return true;return false};
  const clump=(k,n,dist)=>{const a=rnd()*6.283;const cx=Math.round(s[0]+2+Math.cos(a)*dist),cy=Math.round(s[1]+2+Math.sin(a)*dist);for(let j=0;j<n*3&&n>0;j++){const x=cx+Math.floor(rnd()*4)-1,y=cy+Math.floor(rnd()*4)-1;if(x<1||y<1||x>=W-1||y>=H-1||resT[y*W+x])continue;edSetRes(x,y,k);n--}};
  if(!near(4))clump(4,6,8);if(!near(2))clump(2,6,11);if(!near(3))clump(3,5,11);if(!near(1))clump(1,24,13);
  for(let k=0;k<2;k++){const a=rnd()*6.283;mkAnimal('sheep',s[0]+2+Math.cos(a)*6,s[1]+2+Math.sin(a)*6)}}
 for(let k=0;k<Math.round(N/1600);k++){const x=2+Math.floor(rnd()*(W-4)),y=2+Math.floor(rnd()*(H-4));if(ter[y*W+x]!==0||resT[y*W+x])continue;for(let j=0;j<3;j++)mkAnimal('deer',x+rnd()*2,y+rnd()*2)}
 return starts}
regMaps();
/* home menu -> setup screen */
$('#setupBtn').onclick=()=>{$('#setupScr').hidden=false;const c=$('#setupScr .card');if(c)c.scrollTop=0};$('#setupBack').onclick=()=>{$('#setupScr').hidden=true};
$('#newBtn').addEventListener('click',()=>{$('#setupScr').hidden=true});

/* ---------- shifting diplomacy ---------- */
const truceOn=(a,b)=>S&&S.truceT&&S.truceT[a*4+b]>S.t;
function setTruce(a,b,secs){if(!S.truceT)S.truceT=new Array(16).fill(0);S.truceT[a*4+b]=S.truceT[b*4+a]=S.t+secs;for(const u of units)if(u.task&&u.task.k==='atk'){const e=ents.get(u.task.id);if(e&&!isEnemy(u.o,e.o))u.task=null}}
const armyOf=o=>units.reduce((n,u)=>n+(u.o===o&&isMil(u)&&canFight(u)?1:0),0);
function rivalsOf0(){return P.filter(p=>p.i&&p.alive!==false&&p.ai&&isEnemy(0,p.i))}
function joinTeam(i){if(P[0].team==null)P.forEach((p,k)=>{if(p.team==null)p.team=10+k});P[i].team=P[0].team;S.allies=(S.allies||0)+1;$('#allyBtn').hidden=false;
 for(const u of units)if(u.task&&u.task.k==='atk'){const e=ents.get(u.task.id);if(e&&!isEnemy(u.o,e.o))u.task=null}if(P[i].ai)P[i].ai.waves=new Set();terrDirty=true;if(typeof computeFog==='function')computeFog()}
let dipQ=null;
function dipAsk(p,msg,yes,no,yesTxt,noTxt){dipQ={yes,no};$('#dipTxt').innerHTML=(PROF.name?`<small>To ${PROF.name.replace(/</g,'')}</small><br>`:'')+`${leaderImg(p,64)}<i class="sw" style="background:${PCOL[p.i]}"></i><b>${leaderName(p)}</b> <small>of the ${p.civN}</small><br>${msg}`;$('#dipYes').textContent=yesTxt;$('#dipNo').textContent=noTxt;$('#dipScr').hidden=false;paused=true;sfx('horn')}
$('#dipYes').onclick=()=>{$('#dipScr').hidden=true;paused=false;const q=dipQ;dipQ=null;if(q&&q.yes)q.yes()};
$('#dipNo').onclick=()=>{$('#dipScr').hidden=true;paused=false;const q=dipQ;dipQ=null;if(q&&q.no)q.no()};
function dipTick(){if(!S||S.mission||S.tut||S.spectate||peace()||!P[0]||P[0].alive===false)return;if(!$('#dipScr').hidden||!$('#mercScr').hidden)return;
 const rv=rivalsOf0();if(!rv.length)return;const me=P[0],ma=armyOf(0);
 for(const p of rv){const ai=p.ai;if(ai.dipT==null){ai.dipT=S.t+300+Math.random()*240;continue}if(S.t<ai.dipT)continue;ai.dipT=S.t+420+Math.random()*300;
  const ta=armyOf(p.i),others=rv.filter(q=>q!==p);const strongest=others.slice().sort((a,b)=>armyOf(b.i)-armyOf(a.i))[0];
  if(others.length&&strongest&&armyOf(strongest.i)>ta*1.3&&armyOf(strongest.i)>ma*.8&&Math.random()<.6){
   dipAsk(p,`“The power of the ${strongest.civN} grows too great. Stand with us and we will fight them together.”`,()=>{joinTeam(p.i);toast('Alliance formed with the '+p.civN+'!','good');sfx('win');chron(`We swore an alliance with the ${p.civN} against the ${strongest.civN}.`)},()=>{toast('No alliance with the '+p.civN+'.')},'Form an alliance','Refuse');return}
  if(ta>ma*1.3&&me.res.gold>=100){const amt=Math.min(400,Math.max(100,Math.round(me.res.gold*.3/50)*50));
   dipAsk(p,`“Pay us ${amt} gold and we will leave you in peace for a while. Refuse, and our army marches.”`,()=>{if(me.res.gold<amt){toast('Not enough gold!','bad');ai.nextWave=Math.min(ai.nextWave,ai.t+45);return}me.res.gold-=amt;p.res.gold+=amt;setTruce(0,p.i,300);toast(`Paid ${amt} gold. Peace with the ${p.civN} for 5 minutes.`,'good')},()=>{ai.nextWave=Math.min(ai.nextWave,ai.t+60);toast('The '+p.civN+' army is gathering against you!','bad')},`Pay ${amt} gold`,'Refuse');return}
  if(ma>ta*1.3){const gift=Math.min(300,Math.round(p.res.gold*.4/50)*50);
   dipAsk(p,`“We ask for a truce of 5 minutes.${gift>0?` Take ${gift} gold as a sign of good faith.`:''}”`,()=>{const gv=Math.min(gift,Math.max(0,Math.floor(p.res.gold)));if(gv>0){p.res.gold-=gv;me.res.gold+=gv}setTruce(0,p.i,300);toast('Truce with the '+p.civN+' for 5 minutes.','good')},()=>{toast('You refused the truce.')},'Accept truce','Refuse');return}}}
function diploSection(){const rv=rivalsOf0();if(!rv.length)return '';const me=P[0],ma=armyOf(0);
 return '<h3>Rivals</h3>'+rv.map(p=>{const tr=truceOn(0,p.i),left=tr?Math.ceil((S.truceT[p.i]-S.t)/60):0;return `<div class="ach got"><b><i class="sw" style="background:${PCOL[p.i]}"></i>${p.civN}</b>${leaderCard(p)}<span>${tr?`Truce: ${left} min left`:'At war'} · army about ${armyOf(p.i)} (yours ${ma})</span>
  <div class="row"><button class="seg1 on" data-trib="${p.i}">Send 150 gold</button><button class="seg1 ${tr?'':'on'}" data-truce="${p.i}">Ask for a truce</button></div></div>`}).join('')}
function bindDiplo(){$('#allyList').querySelectorAll('[data-trib]').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.trib],me=P[0];if(me.res.gold<150){toast('Not enough gold','bad');return}me.res.gold-=150;p.res.gold+=150;p.ai.tribT=S.t;p.ai.nextWave=Math.max(p.ai.nextWave,p.ai.t+180);toast('The '+p.civN+' envoy accepts your gold. Their attacks are delayed.','good');showAllies()});
 $('#allyList').querySelectorAll('[data-truce]').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.truce];if(truceOn(0,p.i)){toast('You already have a truce.');return}if(S.t<(p.ai.truceAskT||0)){toast('The '+p.civN+' envoy will not talk again so soon.','bad');return}p.ai.truceAskT=S.t+300;
  const ok=armyOf(p.i)<=armyOf(0)*1.2||S.t-(p.ai.tribT||-999)<180;if(ok){setTruce(0,p.i,300);toast('The '+p.civN+' agree to a 5-minute truce.','good')}else toast('The '+p.civN+' envoy laughs at your offer. Send gold first, or grow your army.','bad');showAllies()})}
/* ---------- sea trade ---------- */
function seaTradeTick(){for(const u of units){if(u.type!=='merchant'||u.task||u.gar)continue;const docks=blds.filter(b=>b.type==='dock'&&b.built>=1&&!isEnemy(u.o,b.o));const home=docks.filter(b=>b.o===u.o).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0];
 if(!home)continue;let far=null,fd=8;for(const d of docks){if(d===home)continue;const dd=Math.hypot(d.x-home.x,d.y-home.y);if(dd>fd){fd=dd;far=d}}
 if(!far){if(u.o===0)toastOnce('seatrade','Merchant ships need a second dock far away (yours or an ally’s) to trade with.',60);continue}u.task={k:'trade',a:home.id,b:far.id,leg:0,sea:1};u.path=null}}

/* ---------- kingdom name, coat of arms, career record ---------- */
const TINCT=[['#c8202a','Red'],['#1f4fa8','Blue'],['#1f7a3a','Green'],['#5a2a7a','Purple'],['#1a1a1a','Black'],['#e8c040','Gold'],['#eeeeee','Silver'],['#c86a1a','Orange']];
const DIVS=[['plain','Plain'],['pale','Halves'],['fess','Top & bottom'],['quarter','Quarters'],['chevron','Chevron'],['bend','Diagonal'],['saltire','Saltire'],['cross','Cross']];
const CHARGES=[['lion','Lion'],['eagle','Eagle'],['crown','Crown'],['tower','Tower'],['fleur','Fleur-de-lis'],['star','Star'],['sword','Swords'],['none','None']];
const SHIELDS=[['heater','Heater'],['round','Round'],['kite','Kite']];
const PROF={name:'',f1:0,f2:5,div:'plain',ch:'lion',cc:5,sh:'heater'};try{Object.assign(PROF,JSON.parse(localStorage.getItem('boc-profile')||'{}'))}catch(e){}
const saveProf=()=>{try{localStorage.setItem('boc-profile',JSON.stringify(PROF))}catch(e){}armsC.clear()};
const kName=()=>PROF.name?PROF.name:'Your kingdom';
function shieldPath(g,sh,w,h){g.beginPath();if(sh==='round'){g.ellipse(w/2,h/2,w/2,h/2,0,0,7)}else if(sh==='kite'){g.moveTo(w*.08,h*.05);g.lineTo(w*.92,h*.05);g.quadraticCurveTo(w*.96,h*.45,w/2,h);g.quadraticCurveTo(w*.04,h*.45,w*.08,h*.05)}else{g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h*.5);g.quadraticCurveTo(w,h*.86,w/2,h);g.quadraticCurveTo(0,h*.86,0,h*.5);g.closePath()}}
function drawCharge(g,ch,cx,cy,s,col){g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';const P2=(pts)=>{g.beginPath();g.moveTo(cx+pts[0][0]*s,cy+pts[0][1]*s);for(const p of pts.slice(1))g.lineTo(cx+p[0]*s,cy+p[1]*s);g.closePath();g.fill()};
 if(ch==='star'){const pts=[];for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?.38:.9;pts.push([Math.cos(a)*r,Math.sin(a)*r])}P2(pts)}
 else if(ch==='crown'){P2([[-.8,.45],[-.8,-.35],[-.45,.05],[0,-.6],[.45,.05],[.8,-.35],[.8,.45]]);g.fillRect(cx-.85*s,cy+.5*s,1.7*s,.25*s);for(const x of [-.8,0,.8]){g.beginPath();g.arc(cx+x*s,cy+(x?-.42:-.68)*s,.13*s,0,7);g.fill()}}
 else if(ch==='tower'){g.fillRect(cx-.5*s,cy-.45*s,1*s,1.25*s);for(const x of [-.5,-.12,.26])g.fillRect(cx+x*s,cy-.7*s,.24*s,.3*s);g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.moveTo(cx-.18*s,cy+.8*s);g.lineTo(cx-.18*s,cy+.35*s);g.arc(cx,cy+.35*s,.18*s,Math.PI,0);g.lineTo(cx+.18*s,cy+.8*s);g.fill()}
 else if(ch==='fleur'){g.beginPath();g.moveTo(cx,cy-.95*s);g.quadraticCurveTo(cx+.38*s,cy-.4*s,cx,cy+.15*s);g.quadraticCurveTo(cx-.38*s,cy-.4*s,cx,cy-.95*s);g.fill();for(const d of [-1,1]){g.beginPath();g.moveTo(cx+d*.1*s,cy+.05*s);g.quadraticCurveTo(cx+d*.95*s,cy-.6*s,cx+d*.75*s,cy+.15*s);g.quadraticCurveTo(cx+d*.6*s,cy+.35*s,cx+d*.2*s,cy+.3*s);g.fill()}g.fillRect(cx-.55*s,cy+.25*s,1.1*s,.16*s);g.beginPath();g.moveTo(cx-.12*s,cy+.4*s);g.lineTo(cx+.12*s,cy+.4*s);g.lineTo(cx,cy+.9*s);g.fill()}
 else if(ch==='sword'){for(const d of [-1,1]){g.save();g.translate(cx,cy);g.rotate(d*Math.PI/4);g.fillRect(-.08*s,-.75*s,.16*s,1.2*s);g.beginPath();g.moveTo(-.08*s,-.75*s);g.lineTo(0,-.98*s);g.lineTo(.08*s,-.75*s);g.fill();g.fillRect(-.34*s,.42*s,.68*s,.12*s);g.fillRect(-.06*s,.52*s,.12*s,.3*s);g.beginPath();g.arc(0,.88*s,.1*s,0,7);g.fill();g.restore()}}
 else if(ch==='eagle'){P2([[0,-.75],[.14,-.55],[.1,-.3],[.95,-.62],[.75,-.1],[.4,.05],[.22,.25],[.4,.8],[0,.55],[-.4,.8],[-.22,.25],[-.4,.05],[-.75,-.1],[-.95,-.62],[-.1,-.3],[-.14,-.55]]);g.beginPath();g.arc(cx,cy-.68*s,.17*s,0,7);g.fill()}
 else if(ch==='lion'){P2([[-.55,.85],[-.45,.2],[-.7,-.05],[-.55,-.2],[-.3,-.05],[-.15,-.55],[.05,-.85],[.38,-.82],[.45,-.6],[.3,-.5],[.35,-.3],[.65,-.45],[.62,-.25],[.25,-.05],[.3,.3],[.65,.55],[.5,.85],[.25,.6],[0,.5],[-.2,.85]]);g.lineWidth=.1*s;g.beginPath();g.moveTo(-.5*s+cx,.4*s+cy);g.quadraticCurveTo(cx-.95*s,cy+.2*s,cx-.85*s,cy-.35*s);g.stroke()}}
const armsC=new Map();
function armsCanvas(w,h,o){const k=w+'x'+h;let c=armsC.get(k);if(c)return c;c=document.createElement('canvas');const sc=2;c.width=w*sc;c.height=h*sc;const g=c.getContext('2d');g.scale(sc,sc);paintArms(g,w,h,PROF);armsC.set(k,c);return c}
function paintArms(g,w,h,pf){const c1=TINCT[pf.f1][0],c2=TINCT[pf.f2][0];g.save();shieldPath(g,pf.sh,w,h);g.fillStyle=c1;g.fill();g.save();shieldPath(g,pf.sh,w,h);g.clip();g.fillStyle=c2;
 const d=pf.div;if(d==='pale')g.fillRect(w/2,0,w/2,h);else if(d==='fess')g.fillRect(0,h*.45,w,h);else if(d==='quarter'){g.fillRect(w/2,0,w/2,h*.45);g.fillRect(0,h*.45,w/2,h)}else if(d==='chevron'){g.beginPath();g.moveTo(0,h*.85);g.lineTo(w/2,h*.35);g.lineTo(w,h*.85);g.lineTo(w,h*.6);g.lineTo(w/2,h*.1);g.lineTo(0,h*.6);g.fill()}
 else if(d==='bend'){g.beginPath();g.moveTo(0,0);g.lineTo(w*.25,0);g.lineTo(w,h*.8);g.lineTo(w,h);g.lineTo(w*.75,h);g.lineTo(0,h*.2);g.fill()}else if(d==='saltire'){g.lineWidth=w*.18;g.strokeStyle=c2;g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.moveTo(w,0);g.lineTo(0,h);g.stroke()}else if(d==='cross'){g.fillRect(w*.41,0,w*.18,h);g.fillRect(0,h*.36,w,h*.16)}
 if(pf.ch!=='none'){const plain=d==='plain'||d==='pale'||d==='fess'||d==='chevron'||d==='bend';const s=Math.min(w,h)*(plain?.3:.22);const cc=TINCT[pf.cc][0];const at=[[w/2,h*.45]];if(d==='quarter'||d==='saltire'||d==='cross'){at.length=0;at.push([w/2,h*.44])}
  for(const [x,y] of at){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=s*.15;drawCharge(g,pf.ch,x,y,s,cc);g.restore()}}
 const gl=g.createLinearGradient(0,0,w,h);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=gl;g.fillRect(0,0,w,h);g.restore();
 shieldPath(g,pf.sh,w,h);g.lineWidth=Math.max(1.2,w*.05);g.strokeStyle='#2a1a0c';g.stroke();g.restore()}
/* banner over the player's town centers and castles */
function ARMSFX(){if(!P[0]||(S&&S.hot))return;const c=armsCanvas(18,22);for(const b of blds){if(b.o!==0||b.built<1||(b.type!=='tc'&&b.type!=='castle'))continue;const p=PJ(b.x+b.w+.35,b.y+b.h-.8,0);
 ctx.strokeStyle='#3a2a18';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0],p[1]-62);ctx.stroke();ctx.fillStyle='#c8a050';ctx.beginPath();ctx.arc(p[0],p[1]-63,1.8,0,7);ctx.fill();ctx.drawImage(c,p[0]+1.5,p[1]-60,18,22)}}
/* career record */
const CAREER={games:0,wins:0,losses:0,time:0,trained:0,kills:0,lost:0,gath:0,razed:0,villages:0,mercs:0,streak:0,best:0,fastest:0,longest:0,civ:{},maps:{},missions:0};try{Object.assign(CAREER,JSON.parse(localStorage.getItem('boc-career')||'{}'))}catch(e){}
function recordGame(win){if(!S||S.editor||S.spectate||S.recorded)return;S.recorded=1;const st=P[0].st,c=CAREER;if(S.mission){if(win)c.missions++}
 c.games++;win?c.wins++:c.losses++;c.time+=Math.floor(S.t);c.trained+=st.trained||0;c.kills+=st.kills||0;c.lost+=st.lost||0;c.gath+=Math.floor(st.gath||0);c.razed+=st.razed||0;c.villages+=st.villages||0;c.mercs+=st.mercs||0;
 c.streak=win?c.streak+1:0;c.best=Math.max(c.best,c.streak);if(win&&(!c.fastest||S.t<c.fastest))c.fastest=Math.floor(S.t);c.longest=Math.max(c.longest,Math.floor(S.t));
 const cv=c.civ[P[0].civ]||(c.civ[P[0].civ]={g:0,w:0});cv.g++;if(win)cv.w++;const mn=(MAPS[S.mapType]||{}).n||S.mapType;if(mn){const m=c.maps[mn]||(c.maps[mn]={g:0,w:0});m.g++;if(win)m.w++}
 try{localStorage.setItem('boc-career',JSON.stringify(c))}catch(e){}}
const fmtT=s=>s>=3600?Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min':Math.floor(s/60)+' min';
function careerHTML(){const c=CAREER;if(!c.games)return '<p class="sub">No finished games yet. Your record fills in as you win and lose.</p>';
 const fav=Object.entries(c.civ).sort((a,b)=>b[1].g-a[1].g)[0],bestCiv=Object.entries(c.civ).filter(e=>e[1].w).sort((a,b)=>b[1].w/b[1].g-a[1].w/a[1].g)[0];
 const row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
 return `<table class="stats">${row('Games',c.games)}${row('Wins / losses',c.wins+' / '+c.losses+' ('+Math.round(c.wins/c.games*100)+'%)')}${row('Best win streak',c.best+(c.streak?' (now '+c.streak+')':''))}${row('Fastest victory',c.fastest?fmtT(c.fastest):'—')}${row('Longest game',fmtT(c.longest))}${row('Time on the throne',fmtT(c.time))}
  ${row('Units trained',c.trained.toLocaleString())}${row('Enemies slain',c.kills.toLocaleString())}${row('Units lost',c.lost.toLocaleString())}${row('Buildings razed',c.razed.toLocaleString())}${row('Resources gathered',c.gath.toLocaleString())}${row('Villages claimed',c.villages)}${row('Mercenaries hired',c.mercs)}${row('Missions won',c.missions||0)}${c.champ?row('Greatest champion',c.champ.n+' ('+c.champ.u+', '+c.champ.k+' kills)'):''}
  ${fav?row('Favorite civilization',CIVS[fav[0]]?CIVS[fav[0]].n+' ('+fav[1].g+(fav[1].g===1?' game)':' games)'):fav[0]):''}${bestCiv?row('Best civilization',(CIVS[bestCiv[0]]||{n:bestCiv[0]}).n+' ('+bestCiv[1].w+' of '+bestCiv[1].g+' won)'):''}</table>`}
/* kingdom screen */
function showKingdom(){const opt=(k,list)=>`<div class="seg wrap">${list.map(([v,n],i)=>`<button data-pf="${k}:${typeof PROF[k]==='number'?i:v}" class="${String(PROF[k])===String(typeof PROF[k]==='number'?i:v)?'on':''}">${n}</button>`).join('')}</div>`;
 const sw=(k)=>`<div class="seg wrap">${TINCT.map(([c,n],i)=>`<button data-pf="${k}:${i}" class="${PROF[k]===i?'on':''}" title="${n}" aria-label="${n}"><i class="sw" style="background:${c}"></i>${n}</button>`).join('')}</div>`;
 $('#kgBody').innerHTML=`<div class="kgTop"><canvas id="kgArms" width="180" height="220"></canvas><div><h3>Kingdom name</h3><input id="kgName" maxlength="28" placeholder="e.g. Kingdom of Liberty" value="${(PROF.name||'').replace(/"/g,'&quot;')}"><p class="sub">Shown on your banner, in the game and on your record.</p></div></div>
  <h3>Shield</h3>${opt('sh',SHIELDS)}<h3>Main color</h3>${sw('f1')}<h3>Pattern</h3>${opt('div',DIVS)}<h3>Second color</h3>${sw('f2')}<h3>Emblem</h3>${opt('ch',CHARGES)}<h3>Emblem color</h3>${sw('cc')}<h3>Career record</h3>${careerHTML()}`;
 const g=$('#kgArms').getContext('2d');g.clearRect(0,0,180,220);g.save();g.translate(10,8);paintArms(g,160,200,PROF);g.restore();
 $('#kgName').oninput=e=>{PROF.name=e.target.value.trim();saveProf();kgTitle()};
 $('#kgBody').querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.pf.split(':');PROF[k]=typeof PROF[k]==='number'?+v:v;saveProf();const y=$('#kgScr .card').scrollTop;showKingdom();$('#kgScr .card').scrollTop=y;kgTitle()});$('#kgScr').hidden=false}
function kgTitle(){const c=$('#kgMini');if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);paintArms(g,c.width,c.height,PROF);$('#kgLbl').textContent=kName()}
$('#kgBtn').onclick=showKingdom;$('#kgClose').onclick=()=>{$('#kgScr').hidden=true};kgTitle();

/* ---------- story campaign: The Crown of Ashford ---------- */
const CAMP=[
 {id:'c1',n:'The Burned Hall',intro:'Ashford Hall burns behind you. Your father, the old king, is dead, and his steward Corvin has seized the crown. With a handful of loyal villagers you flee down the river valley. Before Corvin\'s riders find you, you need a real settlement.',
  goal:'Within 14 minutes: 15 villagers, 4 houses and a barracks.',outro:'Smoke rises from your new hearths. Word spreads that the heir of Ashford lives.',
  o:{map:'mainland',size:'s',rivals:1,diff:0,peace:16,res:'std',vmode:'conquest'},setup(){S.mission.end=14*60},
  tick(m){const v=units.filter(u=>u.o===0&&ud(u).tag==='vil').length,h=blds.filter(b=>b.o===0&&b.type==='house'&&b.built>=1).length,br=blds.some(b=>b.o===0&&b.type==='barracks'&&b.built>=1);
   if(v>=15&&h>=4&&br)return 'win';if(S.t>=m.end)return 'Corvin\'s riders found you before you were ready.';const ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;return [`<b>Ch. 1 · The Burned Hall</b> · ${fmt(m.end-S.t)} left`,`${ck(v>=15,'Villagers '+v+'/15')}  ${ck(h>=4,'Houses '+h+'/4')}  ${ck(br,'Barracks')}`]}},
 {id:'c2',n:'The Free Villages',intro:'The river villages pay no lord, but whoever protects them earns their bread. Corvin\'s captain is already riding to claim them. Wolves stalk the woods between.',
  goal:'Own 2 villages at the same time. Keep soldiers next to a village until its bar fills.',outro:'The villagers raise your colors. Their grain and timber now flow to your hall.',
  o:{map:'mainland',size:'s',rivals:1,diff:0,peace:0,res:'std',vmode:'conquest',wild:true},setup(){const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<6;k++){const q=freeAround(tc);mkUnit(k<4?'militia':'archer',0,q.x,q.y)}},
  tick(m){if(!blds.some(b=>b.o===0&&b.type==='tc'))return 'Your town center fell.';const n=(S.sites||[]).filter(s=>s.kind==='village'&&s.o===0).length;if(n>=2)return 'win';return ['<b>Ch. 2 · The Free Villages</b>',`Villages held: ${n}/2`]}},
 {id:'c3',n:'Gold for Swords',intro:'Corvin\'s captain Hrolf holds a walled fort on the old trade road. Your levies alone cannot break it, but the sellswords camped nearby fight for whoever pays.',
  goal:'Destroy Hrolf\'s fort. Hire mercenaries at the camps; you start in the Town Phase with gold to spend.',outro:'Hrolf\'s fort is ash. The trade road, and its gold, is yours.',
  o:{map:'steppe',size:'s',rivals:1,diff:1,peace:0,res:'std',vmode:'conquest',wild:true},setup(){const foe=P[1];foe.ai.pers='turtle';foe.phase=1;recomputeMods(foe);const ftc=blds.find(b=>b.o===1&&b.type==='tc');fortressWalls(ftc);const p=P[0];p.phase=1;recomputeMods(p);p.res.gold+=700},
  tick(){return ['<b>Ch. 3 · Gold for Swords</b>','Destroy Hrolf\'s walled fort. Mercenary camps sell soldiers for gold.']}},
 {id:'c4',n:'Across the Narrow Sea',intro:'Corvin has fled to his island stronghold across the strait, where his ships rule the water. To reach him you must build a fleet and carry an army over the sea.',
  goal:'Defeat the island lord. Build docks, warships and transport cogs.',outro:'Your cogs ground on his beaches and the island falls. Only Ashford itself remains.',
  o:{map:'islands',size:'s',rivals:1,diff:1,peace:5,res:'high',vmode:'conquest',deep:1},setup(){const p=P[0];p.phase=1;recomputeMods(p)},
  tick(){return ['<b>Ch. 4 · Across the Narrow Sea</b>','Defeat the island lord. Select land units and tap a cog to board; select the cog and tap a shore to land.']}},
 {id:'c5',n:'The Crown of Ashford',intro:'Corvin has bought an ally and holds Ashford with two armies. Your cousin\'s kingdom rides at your side. This is the last battle: win it, and the crown is yours.',
  goal:'Defeat Corvin and his ally. Your cousin fights with you. You start in the City Phase.',outro:'Corvin kneels in the ruins of the hall he burned. The bells of Ashford ring for their rightful king.',
  o:{map:'highlands',size:'m',rivals:2,allies:1,diff:2,peace:6,res:'high',vmode:'conquest'},setup(){const p=P[0];p.phase=2;recomputeMods(p);for(const q of P)if(q.i&&myTeam(q.i)){q.phase=2;recomputeMods(q)}},
  tick(){return ['<b>Ch. 5 · The Crown of Ashford</b>','Defeat Corvin and his ally.']}}];
for(const c of CAMP){const ch=c;MISS.push({id:c.id,camp:1,n:c.n,d:c.goal,start(){startChapter(ch)},tick(){const m=S.mission;const r=ch.tick(m);if(r==='win'){missionWin(ch.outro);return true}if(typeof r==='string'){endGame(false,r);return true}objBar(r[0],r[1]);return false}})}
function startChapter(c){$('#campScr').hidden=true;$('#storyTitle').textContent=c.n;$('#storyTxt').textContent=c.intro;$('#storyGoal').textContent=c.goal;$('#storyScr').hidden=false;
 $('#storyGo').onclick=()=>{$('#storyScr').hidden=true;launch(Object.assign({civ:SETUP.civ,pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},c.o),()=>{S.mission={id:c.id};c.setup()})}}
function showCampaign0(){let open=true;$('#campList').innerHTML=CAMP.map((c,i)=>{const done=missDone[c.id],av=open;open=open&&!!done;return `<div class="ach ${done?'got':''}" style="${av?'':'opacity:.45'}"><b>${done?'✅':av?'⚔':'🔒'} Chapter ${i+1}: ${c.n}</b><span>${av?c.goal:'Finish the chapter before to unlock.'}</span>${av?`<button class="big" data-ch="${i}" style="margin-top:6px">${done?'Play again':'Play'}</button>`:''}</div>`}).join('');
 $('#campList').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>startChapter(CAMP[+b.dataset.ch]));$('#campScr').hidden=false}
$('#campClose').onclick=()=>{$('#campScr').hidden=true};
/* ---------- daily challenge ---------- */
const DMODS=[['rich','Rich start','Everyone starts with 1,000 of each resource.'],['poor','Lean times','Everyone starts with very little.'],['town','Head start','You and your rivals begin in the Town Phase.'],['wolves','The long winter','Three times the wolf packs roam the land.'],['blitz','Blitz','No ceasefire, and the rivals play one level harder.'],['mercs','War chest','You start with 800 extra gold. Mercenary camps are near.']];
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function dailySpec(key){const n=parseInt(key.replace(/-/g,''),10);const r=mulberry(n*7919);const pick=a=>a[Math.floor(r()*a.length)];const civ=pick(CKEYS),maps=MKEYS.filter(k=>k!=='fortress');const map=pick(maps),rivals=1+Math.floor(r()*3),mod=pick(DMODS);
 const rc=[];const pool=CKEYS.filter(k=>k!==civ);for(let i=0;i<rivals;i++)rc.push(pool.splice(Math.floor(r()*pool.length),1)[0]);return {key,civ,map,rivals,diff:mod[0]==='blitz'?2:1,mod,rc,seed:n*31+7,vmode:pick(['conquest','conquest','regicide','wonder'])}}
let DAILY={};try{DAILY=JSON.parse(localStorage.getItem('boc-daily')||'{}')}catch(e){}
function dailyStreak(){let s=0;const d=new Date();for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(DAILY[k]&&DAILY[k].won){s++;d.setDate(d.getDate()-1)}else if(s===0&&k===dayKey()){d.setDate(d.getDate()-1)}else break}return s}
function showDaily(){const sp=dailySpec(dayKey()),rec=DAILY[sp.key];const VM={conquest:'Conquest',regicide:'Regicide',wonder:'Wonder race'};
 $('#dailyBody').innerHTML=`<p class="sub">${new Date().toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'})} · the same challenge for everyone today</p>
  <table class="stats"><tr><td>You play</td><td>${CIVS[sp.civ].n}</td></tr><tr><td>Map</td><td>${MAPS[sp.map].n}</td></tr><tr><td>Rivals</td><td>${sp.rc.map(c=>CIVS[c].n).join(', ')}</td></tr><tr><td>Victory</td><td>${VM[sp.vmode]}</td></tr><tr><td>Twist</td><td><b>${sp.mod[1]}</b>: ${sp.mod[2]}</td></tr>
  <tr><td>Your best today</td><td>${rec&&rec.won?'Won in '+fmt(rec.t):rec?rec.tries+' tries, not won yet':'Not played'}</td></tr><tr><td>Daily win streak</td><td>${dailyStreak()} day${dailyStreak()===1?'':'s'}</td></tr></table>`;$('#dailyScr').hidden=false}
function startDaily(){const sp=dailySpec(dayKey());$('#dailyScr').hidden=true;const m=sp.mod[0];
 launch({civ:sp.civ,map:sp.map,size:'m',rivals:sp.rivals,diff:sp.diff,peace:m==='blitz'?0:4,vmode:sp.vmode,res:m==='rich'?'high':m==='poor'?'low':'std',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1,seed:sp.seed,rcivs:sp.rc,wild:true},()=>{
  S.daily=sp.key;const rec=DAILY[sp.key]||(DAILY[sp.key]={won:0,t:0,tries:0});rec.tries++;saveDaily();
  if(m==='town')for(const p of P){p.phase=1;recomputeMods(p)}if(m==='mercs')P[0].res.gold+=800;
  if(m==='wolves'){for(let k=0;k<Math.round(W/20);k++){for(let g=0;g<200;g++){const x=4+Math.random()*(W-8),y=4+Math.random()*(H-8),i=(y|0)*W+(x|0);if(ter[i]!==0||block[i]||blds.some(b=>Math.hypot(b.x-x,b.y-y)<18))continue;for(let j=0;j<3;j++)mkAnimal('wolf',x+Math.random(),y+Math.random());break}}}
  toast('Daily challenge: '+sp.mod[1]+'!','good')})}
const saveDaily=()=>{try{localStorage.setItem('boc-daily',JSON.stringify(DAILY))}catch(e){}};
$('#dailyBtn').onclick=showDaily;$('#dailyGo').onclick=startDaily;$('#dailyClose').onclick=()=>{$('#dailyScr').hidden=true};
/* ---------- spectator mode ---------- */
function startSpectate(){$('#title').hidden=true;$('#loading').hidden=false;setTimeout(()=>{const o=Object.assign({},SETUP,{civ:SETUP.civ,rivals:Math.max(1,Math.min(3,(SETUP.rivals||1)+(SETUP.allies||0))),allies:0,peace:0,tut:0});
 newGame(o,true);S.spectate=true;S.demo=false;S.opts.wild=true;for(const p of P){if(p.ai)p.ai.diff=Math.max(1,o.diff||1)}vis.fill(1);explored.fill(1);$('#loading').hidden=true;beginPlay();$('#allyBtn').hidden=true;$('#hudArms').style.display='none';toast('Spectating: every kingdom is played by the computer. Pan around and change speed from the top bar.','good')},30)}
function spectTick(){if(!S||!S.spectate)return;vis.fill(1);explored.fill(1);
 const rows=P.filter(p=>p.alive!==false).map(p=>`<span style="color:${PCOL[p.i]}">■</span> ${p.civN}: ${PHASE[p.phase]}, ${units.filter(u=>u.o===p.i&&ud(u).tag==='vil').length} villagers, ${units.filter(u=>u.o===p.i&&isMil(u)).length} soldiers`);
 objBar('<b>Spectating</b> · '+fmt(S.t),'');$('#tutSub').innerHTML=rows.join('<br>');
 const alive=P.filter(p=>p.alive!==false);if(alive.length===1)endGame(true,'The '+alive[0].civN+' are the last kingdom standing.')}
$('#watchBtn').onclick=startSpectate;
/* ---------- end of game hooks ---------- */
function endHook(win){$('#nextBtn').hidden=true;$('#cqBack').hidden=!S.conq;if(S.conq){cqResult(win);$('#cqBack').onclick=()=>{$('#end').hidden=true;showTitle();showConquest()}}if(S.spectate){$('#endTitle').textContent='Game over';return}
 if(win&&S.mission){missDone[S.mission.id]=1;try{localStorage.setItem('boc-missions',JSON.stringify(missDone))}catch(e){}const CC=CAMP2.some(c=>c.id===S.mission.id)?CAMP2:CAMP,i=CC.findIndex(c=>c.id===S.mission.id);if(i>=0&&i<CC.length-1){$('#nextBtn').hidden=false;$('#nextBtn').onclick=()=>{$('#end').hidden=true;startChapter(CC[i+1])}}
  if(i===CC.length-1)$('#endSub').textContent=CC[i].outro+' The campaign is complete!'}
 if(S.daily){const r=DAILY[S.daily]||(DAILY[S.daily]={won:0,t:0,tries:1});if(win){r.won=1;r.t=r.t?Math.min(r.t,Math.floor(S.t)):Math.floor(S.t)}saveDaily();if(win)$('#endSub').textContent=`Daily challenge beaten in ${fmt(S.t)}! Streak: ${dailyStreak()} day${dailyStreak()===1?'':'s'}.`}}

/* ---------- civilization voices ---------- */
const VLANG={english:'en-GB',french:'fr-FR',germans:'de-DE',castilians:'es-ES',byzantines:'el-GR',saracens:'ar-SA',vikings:'nb-NO',celts:'en-IE',japanese:'ja-JP',chinese:'zh-CN',mongols:'mn-MN',scots:'en-GB',poles:'pl-PL',rus:'ru-RU',ottomans:'tr-TR',persians:'fa-IR',koreans:'ko-KR',malians:'fr-FR',ethiopians:'am-ET'};
const VTXT={en:{sel:['Yes?','My lord?','Ready.'],selM:['Ready!','At your command.','Sir!'],move:['On my way.','Moving.','Right away.'],atk:['To arms!','Attack!','For the crown!'],work:['I will see to it.','Right away.','Aye.']},
 fr:{sel:['Oui ?','Mon seigneur ?'],selM:['Prêt !','À vos ordres !'],move:['J\'y vais.','En route.'],atk:['Aux armes !','À l\'attaque !'],work:['Tout de suite.','D\'accord.']},
 de:{sel:['Ja?','Mein Herr?'],selM:['Bereit!','Zu Befehl!'],move:['Ich gehe.','Unterwegs.'],atk:['Zu den Waffen!','Angriff!'],work:['Sofort.','Jawohl.']},
 es:{sel:['¿Sí?','¿Mi señor?'],selM:['¡Listo!','¡A sus órdenes!'],move:['En camino.','Voy.'],atk:['¡A las armas!','¡Al ataque!'],work:['Enseguida.','De acuerdo.']},
 el:{sel:['Ναι;','Κύριε;'],selM:['Έτοιμος!','Διατάξτε!'],move:['Πηγαίνω.','Αμέσως.'],atk:['Στα όπλα!','Επίθεση!'],work:['Αμέσως.','Μάλιστα.']},
 ar:{sel:['نعم؟','سيدي؟'],selM:['جاهز!','أمرك!'],move:['في الطريق.','حاضر.'],atk:['إلى السلاح!','هجوم!'],work:['حالا.','حاضر.']},
 nb:{sel:['Ja?','Herre?'],selM:['Klar!','Som du befaler!'],move:['Jeg går.','På vei.'],atk:['Til våpen!','Angrip!'],work:['Straks.','Ja vel.']},
 ja:{sel:['はい？','殿？'],selM:['準備完了！','御意！'],move:['参ります。','移動します。'],atk:['かかれ！','突撃！'],work:['承知しました。','すぐに。']},
 zh:{sel:['是？','大人？'],selM:['准备好了！','遵命！'],move:['这就去。','出发。'],atk:['进攻！','杀！'],work:['马上。','好的。']},
 mn:{sel:['Тийм үү?','Ноёнтон?'],selM:['Бэлэн!','Тушаал!'],move:['Явлаа.','Одоо.'],atk:['Дайр!','Урагшаа!'],work:['Одоо.','За.']},
 pl:{sel:['Tak?','Panie?'],selM:['Gotowy!','Rozkaz!'],move:['Już idę.','W drogę.'],atk:['Do broni!','Do ataku!'],work:['Zaraz.','Dobrze.']},
 ru:{sel:['Да?','Государь?'],selM:['Готов!','Слушаюсь!'],move:['Иду.','Выдвигаюсь.'],atk:['К оружию!','В атаку!'],work:['Сейчас.','Хорошо.']},
 tr:{sel:['Evet?','Efendim?'],selM:['Hazırım!','Emredersiniz!'],move:['Gidiyorum.','Yoldayım.'],atk:['Silah başına!','Saldırın!'],work:['Hemen.','Tamam.']},
 fa:{sel:['بله؟','سرورم؟'],selM:['آماده‌ام!','به فرمان!'],move:['می‌روم.','در راهم.'],atk:['به سلاح!','حمله!'],work:['فوراً.','چشم.']},
 ko:{sel:['네?','주군?'],selM:['준비됐습니다!','명령만 내리십시오!'],move:['가겠습니다.','이동합니다.'],atk:['공격하라!','돌격!'],work:['바로 하겠습니다.','알겠습니다.']},
 am:{sel:['አዎ?','ጌታዬ?'],selM:['ዝግጁ ነኝ!','እሺ ጌታዬ!'],move:['እሄዳለሁ።','በመንገድ ላይ።'],atk:['ወደ ጦር!','ውጉ!'],work:['አሁኑኑ።','እሺ።']}};
let vLast=0,vVoices=null;
function pickVoice(lang){try{if(!vVoices||!vVoices.length)vVoices=speechSynthesis.getVoices();const base=lang.split('-')[0];return vVoices.find(v=>v.lang.replace('_','-')===lang)||vVoices.find(v=>v.lang.toLowerCase().startsWith(base))||null}catch(e){return null}}
function voice(kind,u){if(!u||SETS.voice===0||!AU.set.sfx||!window.speechSynthesis||(S&&S.spectate))return;const now=performance.now();if(now-vLast<1100)return;vLast=now;
 const p=P[u.o];if(!p)return;let lang=VLANG[p.civ]||'en-GB';let vc=pickVoice(lang);let tbl=VTXT[lang.split('-')[0]];if(!vc||!tbl){lang='en-GB';vc=pickVoice('en-GB')||pickVoice('en-US');tbl=VTXT.en}
 const mil=isMil(u);const k=kind==='sel'&&mil?'selM':kind;const arr=tbl[k]||tbl.sel;const txt=arr[Math.floor(Math.random()*arr.length)];
 try{speechSynthesis.cancel();const ut=new SpeechSynthesisUtterance(txt);ut.lang=vc?vc.lang:lang;if(vc)ut.voice=vc;ut.rate=1.12;ut.pitch=ud(u).tag==='vil'?(u.id%2?1.25:1.0):ud(u).tag==='cav'?.8:.9;ut.volume=.85;speechSynthesis.speak(ut)}catch(e){}}
try{if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{vVoices=speechSynthesis.getVoices()}}catch(e){}
/* ---------- photo mode ---------- */
const PFILT=[['none','Natural',''],['warm','Warm','sepia(.25) saturate(1.25) brightness(1.05)'],['sepia','Old print','sepia(.85) contrast(1.05)'],['dusk','Dusk','hue-rotate(-12deg) saturate(1.3) brightness(.85) contrast(1.1)'],['noir','Noir','grayscale(1) contrast(1.25)'],['vivid','Vivid','saturate(1.6) contrast(1.08)']];
let photo=null;
function startPhoto(){if(!running)return;photo={f:0,wasPaused:paused,hud:$('#hud').hidden};paused=true;$('#pause').hidden=true;$('#hud').hidden=true;$('#photoBar').hidden=false;photoUI()}
function photoUI(){$('#photoF').innerHTML=PFILT.map((f,i)=>`<button data-pfi="${i}" class="${photo.f===i?'on':''}">${f[1]}</button>`).join('');$('#photoF').querySelectorAll('[data-pfi]').forEach(b=>b.onclick=()=>{photo.f=+b.dataset.pfi;$('#game').style.filter=PFILT[photo.f][2];photoUI()});$('#game').style.filter=PFILT[photo.f][2]}
function endPhoto(){if(!photo)return;$('#game').style.filter='';$('#photoBar').hidden=true;$('#hud').hidden=false;paused=photo.wasPaused;photo=null}
function snapPhoto(){const src=$('#game');const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.filter=PFILT[photo.f][2]||'none';g.drawImage(src,0,0);g.filter='none';
 const vg=g.createRadialGradient(c.width/2,c.height/2,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.max(c.width,c.height)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,c.width,c.height);
 const s=c.height/420;const a=armsCanvas(18,22);g.drawImage(a,14*s,c.height-44*s,24*s,30*s);g.font=`700 ${15*s}px Cinzel,serif`;g.fillStyle='rgba(255,240,210,.92)';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=4*s;g.fillText((PROF.name||'Battle of the Crowns')+' · '+PHASE[P[0].phase]+' · '+fmt(S.t),44*s,c.height-22*s);g.shadowBlur=0;
 const name='crowns-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';flashPhoto();
 c.toBlob(async bl=>{if(!bl){toast('Could not save the photo.','bad');return}const file=new File([bl],name,{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Battle of the Crowns'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const url=URL.createObjectURL(bl);const l=document.createElement('a');l.href=url;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Photo saved to your downloads.','good')},'image/png')}
function flashPhoto(){const f=$('#photoFlash');f.hidden=false;f.style.opacity=1;setTimeout(()=>{f.style.opacity=0},60);setTimeout(()=>{f.hidden=true},400);sfx('click')}
$('#photoBtn').onclick=startPhoto;$('#photoSnap').onclick=snapPhoto;$('#photoExit').onclick=endPhoto;
$('#photoHide').onclick=()=>{$('#photoBar').classList.toggle('mini')};
/* ---------- encyclopedia ---------- */
let encTab='units';
function encIcon(k,t){const key=(k==='u'?'u_':'b_')+t;return ICON&&ICON[key]?`<img src="${ICON[key]}" alt="">`:''}
const costTxt=c=>Object.entries(c||{}).filter(e=>e[1]).map(([r,v])=>v+' '+r).join(', ')||'free';
function showEnc(){const q=($('#encQ').value||'').toLowerCase();const M=s=>!q||s.toLowerCase().includes(q);let h='';
 if(encTab==='units'){const hide=new Set(['sheep','king']);h=Object.entries(U).filter(([k,d])=>!hide.has(k)&&!k.startsWith('h_')&&M(d.n+' '+(d.d||''))).sort((a,b)=>a[1].ph-b[1].ph||a[1].n.localeCompare(b[1].n)).map(([k,d])=>{const uu=Object.values(CIVS).find(c=>c.uu===k);
  return `<div class="ent">${encIcon('u',k)}<div><b>${d.n}</b>${uu?` <small>(${uu.n} only)</small>`:''}<span>${d.d||''}</span><small>${PHASE[d.ph]} · ${costTxt(d.cost)} · HP ${d.hp} · attack ${d.atk}${d.rng?' · range '+d.rng:''} · armor ${d.arm[0]}/${d.arm[1]} · speed ${d.spd}</small></div></div>`}).join('')}
 else if(encTab==='heroes'){h=Object.entries(U).filter(([k,d])=>k.startsWith('h_')&&M(d.n+' '+(d.d||''))).map(([k,d])=>{const cv=Object.values(CIVS).find(c=>c.hero===k);return `<div class="ent">${encIcon('u',k)}<div><b>${d.n}</b>${cv?` <small>(${cv.n})</small>`:''}<span>${d.d||''}</span><small>${PHASE[d.ph]} · ${costTxt(d.cost)} · HP ${d.hp} · attack ${d.atk}</small></div></div>`}).join('')}
 else if(encTab==='buildings'){h=Object.entries(B).filter(([k,d])=>!d.hidden&&M(d.n+' '+(d.d||''))).sort((a,b)=>(a[1].ph||0)-(b[1].ph||0)).map(([k,d])=>`<div class="ent">${encIcon('b',k)}<div><b>${d.n}</b><span>${d.d||''}</span><small>${PHASE[d.ph||0]} · ${costTxt(d.cost)} · HP ${d.hp} · ${d.w}×${d.h}${d.train?' · trains '+d.train.filter(t=>U[t]).map(t=>U[t].n).join(', '):''}</small></div></div>`).join('')}
 else if(encTab==='techs'){h=Object.entries(TECH).filter(([k,d])=>M(d.n+' '+(d.d||''))).sort((a,b)=>(a[1].ph||0)-(b[1].ph||0)).map(([k,d])=>`<div class="ent"><div><b>${d.n}</b><span>${d.d||''}</span><small>${PHASE[d.ph||0]} · ${costTxt(d.cost)}${d.tm?' · '+d.tm+' s':''}</small></div></div>`).join('')}
 else{h=Object.entries(CIVS).filter(([k,c])=>M(c.n+' '+(c.bonus||''))).map(([k,c])=>`<div class="ent"><div><b>${c.n}</b><span>${c.bonus||''}</span><small>Unique unit: ${U[c.uu]?U[c.uu].n:'—'} · Hero: ${U[c.hero]?U[c.hero].n:'—'} · Building style: ${({west:'Western',east:'Eastern',mid:'Middle Eastern',norse:'Northern'})[c.style]||c.style}</small></div></div>`).join('')}
 $('#encList').innerHTML=h||'<p class="sub">Nothing matches.</p>';$('#encTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.et===encTab))}
$('#encTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{encTab=b.dataset.et;showEnc();$('#encList').scrollTop=0});$('#encQ').oninput=showEnc;
const openEnc=()=>{if(!ICON||!ICON.u_villager)try{makeIcons(SETUP&&CIVS[SETUP.civ]?CIVS[SETUP.civ].style:'west')}catch(e){}showEnc();$('#encScr').hidden=false};
$('#encBtn').onclick=openEnc;$('#encBtn2').onclick=openEnc;$('#encClose').onclick=()=>{$('#encScr').hidden=true};

/* ---------- veteran units: ranks, names, kill tallies ---------- */
const VNAMES={english:['Aldric','Edmund','Godwin','Osric','Wystan','Leofric','Hugh','Ralf','Thomas','Walter'],french:['Gauthier','Renaud','Thibaut','Amaury','Bertrand','Guillaume','Hugues','Roland'],germans:['Konrad','Ulrich','Dietrich','Gottfried','Heinrich','Lothar','Rupert','Wolfram'],
 castilians:['Rodrigo','Alvar','Diego','Sancho','Fernán','Gonzalo','Íñigo','Pelayo'],byzantines:['Basil','Nikephoros','Leo','Theodore','Bardas','Isaac','Andronikos','Michael'],saracens:['Yusuf','Tariq','Khalid','Usama','Saif','Rashid','Faris','Zaid'],
 vikings:['Bjorn','Ragnar','Halvard','Sigurd','Eirik','Ulf','Torstein','Harald'],celts:['Brennus','Cathal','Fergus','Niall','Conall','Bran','Ewan','Donal'],japanese:['Takeshi','Masashige','Yoshitsune','Kagetora','Nobuyuki','Tadakatsu','Hideo','Kenshin'],
 chinese:['Wei','Zhao','Yue','Liang','Guan','Han','Feng','Jun'],mongols:['Temur','Batu','Subutai','Jebe','Arslan','Bor','Khasar','Chagan'],scots:['Angus','Duncan','Malcolm','Hamish','Ruaridh','Callum','Fergus','Iain'],
 poles:['Bolesław','Kazimierz','Mieszko','Zbigniew','Jarosław','Władysław','Przemysł','Sobiesław'],rus:['Yaroslav','Svyatoslav','Vsevolod','Mstislav','Dobrynya','Ilya','Oleg','Igor'],ottomans:['Osman','Orhan','Murad','Bayezid','Mehmed','Selim','Kemal','Turgut'],
 persians:['Rostam','Kaveh','Arash','Bahram','Darius','Kourosh','Babak','Mehrdad'],koreans:['Gwanggaeto','Eulji','Yi Sun','Gang Gam','Kim Yu','Seo Hui','Choe Young','Gyebaek'],malians:['Sundiata','Mansa','Fakoli','Tiramakhan','Kankan','Sumanguru','Bala','Sakura'],
 ethiopians:['Yekuno','Amda','Zara','Gebre','Tewodros','Lalibela','Dawit','Yohannes']};
const VEPI=['the Bold','the Unbroken','Ironhand','the Fearless','Lionheart','the Grim','Stormblade','the Wall','Oathkeeper','the Red'];
const VEPI2=['the Bold','the Unbroken','Ironside','the Fearless','Lionheart','the Grim','the Steady','the Wall','Old Reliable','the Ace'];
/* later ages: period first names and army ranks */
const VNAMES2={english:['Arthur','George','Harold','Albert','Frederick','Stanley','Walter','Edward'],french:['Marcel','Lucien','Henri','Émile','Gaston','Pierre','René','Jules'],germans:['Friedrich','Wilhelm','Otto','Karl','Ernst','Hermann','Ludwig','Paul'],
 castilians:['Manuel','Francisco','Antonio','Ramón','Joaquín','Emilio','Vicente','Rafael'],byzantines:['Nikolaos','Georgios','Dimitrios','Ioannis','Konstantinos','Spyros','Petros','Andreas'],saracens:['Ahmad','Mahmud','Hassan','Ibrahim','Mustafa','Omar','Jamal','Karim'],
 vikings:['Lars','Erik','Nils','Anders','Olaf','Gustav','Sven','Knut'],celts:['Seán','Pádraig','Liam','Cormac','Declan','Eamon','Brendan','Kieran'],japanese:['Hiroshi','Kenji','Takeo','Isamu','Saburo','Minoru','Shigeru','Tadashi'],
 chinese:['Wei','Jian','Ming','Hai','Guo','Zhi','Ping','Bao'],mongols:['Bat','Ganbold','Dorj','Sukh','Tömör','Bayar','Erdene','Naran'],scots:['Alasdair','Hamish','Douglas','Gordon','Ewan','Fraser','Murdo','Angus'],
 poles:['Stanisław','Józef','Tadeusz','Jan','Władysław','Kazimierz','Henryk','Zygmunt'],rus:['Ivan','Dmitri','Nikolai','Alexei','Sergei','Pavel','Mikhail','Grigori'],ottomans:['Mustafa','İsmet','Kâzım','Fevzi','Ali','Hüseyin','Cemal','Refik'],
 persians:['Reza','Ali','Hossein','Mohammad','Dariush','Jamshid','Farhad','Bijan'],koreans:['Min-ho','Sung','Jin','Hyun','Dong','Yong','Chul','Tae'],malians:['Modibo','Moussa','Amadou','Seydou','Bakary','Ibrahim','Oumar','Souleymane'],
 ethiopians:['Haile','Tekle','Mengistu','Abebe','Kebede','Desta','Girma','Tesfaye']};
const RANKS2=['','Corporal','Sergeant','Captain'];
const rankN=u=>(P[u.o]&&P[u.o].phase>=6?RANKS2:RANKS)[u.rank||1];
const RANKS=['','Veteran','Elite','Champion'],RANKXP=[0,60,160,320];
function vetName(u){if(!u.vn)return '';return rankN(u)+' '+u.vn+(u.rank>=3&&u.ve?' '+u.ve:'')}
function promote(u,r){if(!u.vn){const pool=(P[u.o].phase>=6?VNAMES2:VNAMES)[P[u.o].civ]||VNAMES.english;u.vn=pool[(u.id*7+r)%pool.length]}if(r>=3&&!u.ve){const ep=P[u.o].phase>=6?VEPI2:VEPI;u.ve=ep[(u.id*3)%ep.length]}
 /* at most one promotion notice every few seconds (champions always announce), so a big battle does not bury the screen */
 if(u.o===0&&(r>=3||!(promote.t>S.t)||promote.t>S.t+30)){promote.t=S.t+6;const d=U[u.type],veh=d.tag==='sie'||d.air||d.nav;toast(veh?`${d.n} crew under ${u.vn} is promoted to ${(P[u.o].phase>=6?RANKS2:RANKS)[r]}${r>=3?': '+vetName(u)+'!':'.'}`:`${d.n} ${u.vn} is promoted to ${(P[u.o].phase>=6?RANKS2:RANKS)[r]}${r>=3?': '+vetName(u)+'!':'.'}`,'good',{x:u.x,y:u.y});sfx('fanfare')}}
function vetDeath(u){if(!u.vn||u.o!==0)return;if((u.rank||1)>=3||!(vetDeath.t>S.t)||vetDeath.t>S.t+30){vetDeath.t=S.t+8;toast(`${vetName(u)} has fallen${u.kills>0?' after '+u.kills+' kill'+(u.kills===1?'':'s'):''}.`,'bad',{x:u.x,y:u.y})}if(typeof chron==='function')chron(`${vetName(u)} fell in battle after ${u.kills||0} kills.`)}
function noteKill(a){if(!a||a.k!=='u')return;a.kills=(a.kills||0)+1;if(a.o===0&&a.vn&&(!CAREER.champ||a.kills>CAREER.champ.k)){CAREER.champ={n:vetName(a),k:a.kills,u:U[a.type].n,civ:P[0].civN}}}

/* ---------- kingdom chronicle ---------- */
const SEASONN=['Spring','Summer','Autumn','Winter'];
const yearLen=()=>seasonsOn()?SEAS_LEN*4:480;
function gameDate(t){t=t==null?S.t:t;const y=1+Math.floor(t/yearLen());return seasonsOn()?`${SEASONN[Math.floor(t/SEAS_LEN)%4]} of Year ${y}`:`Year ${y}`}
function chron(txt,big){if(!S||S.editor||S.spectate&&!big)return;if(!S.chron)S.chron=[];const last=S.chron[S.chron.length-1];if(last&&last.x===txt&&S.t-last.t<20)return;S.chron.push({t:Math.floor(S.t),x:txt});if(S.chron.length>160)S.chron.splice(1,1)}
function showChron(){const c=S&&S.chron||[];let h=`<p class="sub">${PROF.name?'The Chronicle of '+PROF.name.replace(/</g,''):'The Chronicle of your Kingdom'}${S&&S.court?' · reign of '+courtTitle():''}</p>`;let lastY='';
 for(const e of c){const y=gameDate(e.t);if(y!==lastY){h+=`<h3>${y}</h3>`;lastY=y}h+=`<p class="ce">${e.x.replace(/</g,'&lt;')}</p>`}
 if(!c.length)h+='<p class="sub">Nothing has been written yet.</p>';$('#chronBody').innerHTML=h;$('#chronScr').hidden=false;$('#chronBody').scrollTop=99999}
$('#chronBtn').onclick=()=>{showChron()};$('#chronBtn2').onclick=()=>{showChron()};$('#chronClose').onclick=()=>{$('#chronScr').hidden=true};
const DEATHS=[];function noteDeath(u){if(!S)return;DEATHS.push({x:u.x,y:u.y,o:u.o,t:S.t});if(DEATHS.length>400)DEATHS.splice(0,100)}
function where(x,y){const tc=blds.find(b=>b.o===0&&(b.type==='tc'||b.type==='castle'));if(!tc)return 'on the field';const dx=x-tc.x-2,dy=y-tc.y-2,d=Math.hypot(dx,dy);if(d<12)return 'at the gates of our town';
 const sx=dx-dy,sy=dx+dy;const dir=Math.abs(sx)>Math.abs(sy)*1.6?(sx>0?'east':'west'):Math.abs(sy)>Math.abs(sx)*1.6?(sy>0?'south':'north'):(sy>0?(sx>0?'south-east':'south-west'):(sx>0?'north-east':'north-west'));
 const s=(S.sites||[]).find(v=>v.kind==='village'&&Math.hypot(v.x+2-x,v.y+2-y)<8);if(s)return 'by the village '+dir+' of our town';if(ter[(y|0)*W+(x|0)]===1||ter[(y|0)*W+(x|0)]===2)return 'on the waters '+dir+' of our town';return (d>40?'far to the ':'to the ')+dir}
function battleTick(){if(!S||S.spectate)return;const rec=DEATHS.filter(d=>S.t-d.t<25);if(rec.length<12||S.t-(S.battleT||-999)<60)return;let cx=0,cy=0;for(const d of rec){cx+=d.x;cy+=d.y}cx/=rec.length;cy/=rec.length;
 const near=rec.filter(d=>Math.hypot(d.x-cx,d.y-cy)<10);if(near.length<10)return;S.battleT=S.t;const ours=near.filter(d=>d.o===0).length,theirs=near.length-ours;if(!ours&&!near.some(d=>isEnemy(0,d.o)))return;
 const sides=[...new Set(near.filter(d=>d.o!==0).map(d=>P[d.o]&&P[d.o].civN))].filter(Boolean);chron(`A great battle was fought ${where(cx,cy)}${sides.length?' against the '+sides.join(' and the '):''}. ${ours} of ours and ${theirs} of theirs fell.`)}
/* ---------- random events ---------- */
const EVENTS=['bandits','plague','festival','drought','hero','caravan','vein','bandits','festival','hero'];
function eventTick(){if(!S||S.sandbox||S.mission||S.tut||S.spectate||S.editor||!P[0]||P[0].alive===false)return;if(S.evT==null){S.evT=S.t+360+Math.random()*180;return}if(S.t<S.evT)return;S.evT=S.t+360+Math.random()*240;
 let ev=EVENTS[(Math.random()*EVENTS.length)|0];if(ev==='bandits'&&peace())ev='caravan';runEvent(ev,0);if(Math.random()<.5){const ai=P.filter(p=>p.i&&p.ai&&p.alive!==false);if(ai.length)runEvent(['plague','festival','drought','vein'][(Math.random()*4)|0],ai[(Math.random()*ai.length)|0].i)}}
function homeOf(o){return blds.find(b=>b.o===o&&b.type==='tc')||blds.find(b=>b.o===o&&!B[b.type].flat)}
function runEvent(ev,o){const p=P[o],tc=homeOf(o);if(!tc)return;const me=o===0;
 if(ev==='bandits'){let sx=0,sy=0,ok=false;for(let g=0;g<200;g++){const a=Math.random()*6.283,r=22+Math.random()*10;sx=tc.x+2+Math.cos(a)*r;sy=tc.y+2+Math.sin(a)*r;const i=(sy|0)*W+(sx|0);if(sx>2&&sy>2&&sx<W-2&&sy<H-2&&ter[i]!==1&&ter[i]!==4&&!block[i]){ok=true;break}}if(!ok)return;
  const n=4+Math.floor(S.t/600);for(let k=0;k<Math.min(10,n);k++){const a=mkAnimal('bandit',sx+Math.random()*2,sy+Math.random()*2);if(a){a.hx=tc.x+2+(sx-tc.x)*.4;a.hy=tc.y+2+(sy-tc.y)*.4}}
  if(me){toast((typeof viewPhase==='function'&&viewPhase()>=6)?'Raiders are loose in the countryside! Guard your workers.':'Bandits are raiding the countryside! Guard your villagers.','bad',{x:sx,y:sy});sfx('horn');advise('marshal','Sire, a band of outlaws has been seen '+where(sx,sy)+'. Send soldiers before they reach our fields.',1)}chron(me?`Outlaws came out of the wilds ${where(sx,sy)} to raid our lands.`:'');return}
 if(ev==='plague'){const has=blds.some(b=>b.o===o&&b.type==='temple'&&b.built>=1);S.plague=S.plague||{};S.plague[o]={until:S.t+(has?40:75),mild:has};if(me){toast(has?'Plague! Your monks are tending the sick.':'Plague strikes your town! Villagers fall ill. A Monastery would help.','bad');advise('steward',has?'The monks hold the plague at bay, but keep the people close.':'Sire, sickness spreads among the villagers. A monastery would ease it.',1)}chron(me?(has?'Plague came to our town, but the monks of our monastery saved many.':'A plague swept through our town and many villagers fell ill.'):'');return}
 if(ev==='festival'){p.res.food+=250;p.res.gold+=100;S.fest=S.fest||{};S.fest[o]=S.t+120;if(me){toast('Harvest festival! +250 food, +100 gold, and your villagers work 15% faster for 2 minutes.','good');sfx('fanfare')}chron(me?'A great harvest festival was held. The people feasted and worked with glad hearts.':'');return}
 if(ev==='drought'){S.drought=S.drought||{};S.drought[o]=S.t+180;if(me){toast('Drought! Fields yield 30% less for 3 minutes.','bad');advise('steward','The fields are parched, Sire. Gather berries, hunt and fish while the drought lasts.',1)}chron(me?'A summer drought withered the crops in our fields.':'');return}
 if(ev==='caravan'){p.res.gold+=150;if(me)toast((typeof viewPhase==='function'&&viewPhase()>=6)?'A trade convoy passes through and pays its duties: +150 gold.':'A rich merchant caravan passes through and pays a toll: +150 gold.','good');chron(me?'A merchant caravan from distant lands passed through and paid its toll in gold.':'');return}
 if(ev==='vein'){for(let g=0;g<200;g++){const a=Math.random()*6.283,r=8+Math.random()*8,x=Math.round(tc.x+2+Math.cos(a)*r),y=Math.round(tc.y+2+Math.sin(a)*r);let ok=true;for(let j=0;j<3&&ok;j++)for(let i=0;i<3&&ok;i++){const k=(y+j)*W+x+i;if(x+i<1||y+j<1||x+i>=W-1||y+j>=H-1||ter[k]!==0||block[k]||resT[k])ok=false}
   if(!ok)continue;for(let j=0;j<3;j++)for(let i=0;i<3;i++)if((i+j)%2===0||Math.random()<.6)setRes(x+i,y+j,2);renderGround(S.seed);if(me)toast('Miners have struck a new vein of gold near your town!','good',{x:x+1,y:y+1});chron(me?'Our miners struck a rich vein of gold close to town.':'');break}return}
 if(ev==='hero'){if(!me)return;const others=Object.keys(CIVS).filter(k=>k!==p.civ&&CIVS[k].hero&&U[CIVS[k].hero]);const civ=others[(Math.random()*others.length)|0];const ht=CIVS[civ].hero,cost=250;
  dipAsk({i:0,civN:'A wandering hero'},`“I am ${U[ht].n}, far from the lands of the ${CIVS[civ].n}. For ${cost} gold, ${(typeof viewPhase==='function'&&viewPhase()>=6)?'I will fight for you':'my sword is yours'}.”`,()=>{if(p.res.gold<cost){toast('Not enough gold, and the hero rides on.','bad');return}p.res.gold-=cost;const q=freeAround(tc);const u=mkUnit(ht,0,q.x,q.y);u.vn=U[ht].n;calcPop(p);toast(U[ht].n+' joins your cause!','good',{x:q.x,y:q.y});chron(`${U[ht].n}, a wandering hero of the ${CIVS[civ].n}, swore his sword to our crown.`)},()=>{toast('The hero rides on.');},`Hire for ${cost} gold`,'Send away');return}}
function eventEffects(){if(!S)return;if(S.plague)for(const k in S.plague){const pl=S.plague[k];if(S.t>pl.until){delete S.plague[k];continue}for(const u of units){if(u.o!==+k||ud(u).tag!=='vil'||u.gar)continue;if(Math.random()<(pl.mild?.08:.2)){u.hp-=1.5;if(u.hp<=0)kill(u,null)}}}}
const festMul=o=>S&&S.fest&&S.fest[o]>S.t?1.15:1,droughtMul=o=>S&&S.drought&&S.drought[o]>S.t?.7:1;
/* ---------- the ruler's court ---------- */
function courtInit(){if(!S||S.court||S.editor||S.spectate||S.hot||!P[0])return;const pool=VNAMES[P[0].civ]||VNAMES.english;const r=Math.random;
 S.court={king:pool[(r()*pool.length)|0],age:30+((r()*16)|0),born:0,heir:null,reign:1,queen:null,regnal:1};chron(`${courtTitle()} took up the crown and founded our realm.`)}
function courtTitle(){const c=S.court;if(!c)return '';const ro=['','I','II','III','IV','V','VI'];return `${KTITLE[P[0].civ]||'King'} ${c.king}${c.regnal>1?' '+ro[Math.min(6,c.regnal)]:''}`}
const KTITLE={japanese:'Shogun',chinese:'Emperor',mongols:'Khan',ottomans:'Sultan',persians:'Shah',byzantines:'Emperor',rus:'Grand Prince',malians:'Mansa',ethiopians:'Negus',saracens:'Sultan',koreans:'King',germans:'Emperor'};
function courtTick(){if(!S||!S.court||S.spectate)return;const c=S.court,yr=Math.floor(S.t/yearLen());if(!c.early&&S.t>300){c.early=1;if(Math.random()<.65){const pool=VNAMES[P[0].civ]||VNAMES.english;c.heir={n:pool[((Math.random()*pool.length)|0)],age:0};toast(`An heir is born! Prince ${c.heir.n} brings joy to the court.`,'good');chron(`Prince ${c.heir.n} was born, heir to ${courtTitle()}.`);P[0].res.food+=100}}if(c.lastY==null){c.lastY=yr;return}if(yr===c.lastY)return;c.lastY=yr;c.age++;
 const pool=VNAMES[P[0].civ]||VNAMES.english;
 if(!c.heir&&Math.random()<.7){c.heir={n:pool[((Math.random()*pool.length)|0)],age:0};toast(`An heir is born! Prince ${c.heir.n} brings joy to the court.`,'good');chron(`Prince ${c.heir.n} was born, heir to ${courtTitle()}.`);P[0].res.food+=100;return}
 if(c.heir)c.heir.age++;const risk=c.age<50?.03:c.age<60?.12:.3;
 if(Math.random()<risk){const old=courtTitle(),oage=c.age;if(c.heir){const same=c.heir.n===c.king;c.king=c.heir.n;c.regnal=same?c.regnal+1:1;c.age=Math.max(16,c.heir.age+16);c.heir=null;toast(`${old} has died at the age of ${oage}. Long live ${courtTitle()}!`,'bad');sfx('horn');chron(`${old} died at the age of ${oage}, and ${courtTitle()} was crowned.`)}
  else{c.age=Math.max(24,c.age-25);c.king=pool[(Math.random()*pool.length)|0];c.regnal=1;toast(`${old} has died without an heir! After a quarrel, the nobles crown ${courtTitle()}.`,'bad');chron(`${old} died without an heir. The nobles quarrelled, and at last crowned ${courtTitle()}.`);for(const k of R4)P[0].res[k]=Math.floor(P[0].res[k]*.85)}}
 else if(c.age%5===0)chron(`${courtTitle()} celebrated the ${c.age}th year of his life.`)}
function showCourt(){if(!S.court)courtInit();const c=S.court;$('#courtBody').innerHTML=`<table class="stats"><tr><td>Ruler</td><td><b>${courtTitle()}</b>, aged ${c.age}</td></tr><tr><td>Heir</td><td>${c.heir?'Prince '+c.heir.n+', aged '+c.heir.age:'None yet: the succession is uncertain'}</td></tr><tr><td>Date</td><td>${gameDate()}</td></tr><tr><td>Realm</td><td>${PROF.name||'Your kingdom'} · ${PHASE[P[0].phase]} Phase</td></tr></table>
 <h3>Advisors</h3><div class="ent"><div><b>📜 The Steward</b><span>Watches the economy: idle villagers, housing, full stores and lean times.</span></div></div><div class="ent"><div><b>⚔️ The Marshal</b><span>Watches for danger: raids, weak armies and threatened walls.</span></div></div><div class="ent"><div><b>🕊️ The Chancellor</b><span>Watches the realm: when to advance, trade and treat with rivals.</span></div></div>`;$('#courtScr').hidden=false}
$('#courtBtn').onclick=showCourt;$('#courtClose').onclick=()=>{$('#courtScr').hidden=true};$('#courtChron').onclick=()=>{$('#courtScr').hidden=true;showChron()};
/* advisors */
const ADV={steward:['📜','Steward'],marshal:['⚔️','Marshal'],chancellor:['🕊️','Chancellor']};
function advise(who,msg,force){if(!S||S.spectate||SETS.adv===0)return;S.advT=S.advT||{};if(!force&&S.t-(S.advT[who]||-999)<120)return;if(!force&&S.t-(S.advAny||-999)<45)return;S.advT[who]=S.t;S.advAny=S.t;const a=ADV[who];toast(`${a[0]} ${a[1]}: ${msg}`,'adv');
 if(SETS.voice!==0&&window.speechSynthesis&&AU.set.sfx)try{const ut=new SpeechSynthesisUtterance(msg.replace(/<[^>]*>/g,''));ut.lang='en-GB';const v=pickVoice('en-GB');if(v)ut.voice=v;ut.rate=1.05;ut.pitch=who==='marshal'?.8:who==='steward'?1:.95;ut.volume=.8;speechSynthesis.cancel();speechSynthesis.speak(ut)}catch(e){}}
function adviseTick(){try{adviseTick2()}catch(e){}}
function adviseTick2(){if(!S||!running||S.spectate||S.tut||!P[0]||P[0].alive===false)return;const p=P[0];if(S.t<90)return;
 const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar).length;if(idle>=3)return advise('steward',`${idle} villagers stand idle. Tap the villager button to put them to work.`);
 if(p.popCap<200&&p.pop>=p.popCap-1&&!blds.some(b=>b.o===0&&b.type==='house'&&b.built<1))return advise('steward','Our houses are full. Build more houses so we can grow.');
 for(const k of ['wood','gold','food','stone'])if(p.res[k]>1800)return advise('steward',`Our stores overflow with ${k}. Put it to use: train, build or research.`);
 const next=p.phase+1;if(PHASE[next]&&TECH[PHASE_UP[p.phase]]){const t=TECH[PHASE_UP[p.phase]];if(afford(p,costOf?costOf(p,t.cost,'t',PHASE_UP[p.phase]):t.cost)&&!blds.some(b=>b.o===0&&b.queue&&b.queue.some(q=>q.t===PHASE_UP[p.phase]||q.u===PHASE_UP[p.phase])))return advise('chancellor',`We can afford to advance to the ${PHASE[next]} Phase. Do it at the Town Center.`)}
 const ma=units.filter(u=>u.o===0&&isMil(u)).length,rv=P.filter(q=>q.i&&isEnemy(0,q.i)&&q.alive!==false);const strong=rv.map(q=>[q,units.filter(u=>u.o===q.i&&isMil(u)).length]).sort((a,b)=>b[1]-a[1])[0];
 if(strong&&!peace()&&strong[1]>Math.max(8,ma*1.8))return advise('marshal',`The ${strong[0].civN} field an army far larger than ours. We need more soldiers, or walls and towers.`);
 if(peace()&&S.opts&&S.opts.peace&&S.opts.peace*60-S.t<60&&S.opts.peace*60-S.t>0)return advise('marshal','The ceasefire ends within the minute. Ready the army!',1);
 if(p.phase>=1&&!blds.some(b=>b.o===0&&b.type==='market')&&S.t>900)return advise('chancellor','A market would let us trade surplus goods and send trade carts.')}

/* ---------- conquest campaign: a world map of territories ---------- */
const CQ_NAMES=['Ashford','Eastvale','Highmoor','Ravenhold','Stonebrook','Dunmere','Wolfden','Goldcrest','Thornwick','Saltmarsh','Ironpeak','Greywater','Brightmeadow','Kingsreach','Fenwood','Crowhaven'];
const CQ_MAPS=['mainland','highlands','rivers','steppe','marsh','alpine','blackforest','goldrush','mediterranean','canyon','mountainpass','mainland','rivers','highlands','steppe','blackforest'];
const CQ_YIELD=['food','wood','gold','stone'];
let CQ=null;try{CQ=JSON.parse(localStorage.getItem('boc-conq')||'null')}catch(e){}
const cqSave=()=>{try{localStorage.setItem('boc-conq',JSON.stringify(CQ))}catch(e){}};
const CW=360,CH=230;let cqPix=null,cqFor=null;
function cqRand(seed){return mulberry(seed)}
function cqNew(){const r=cqRand((Math.random()*1e9)|0);const n=15;const T=[];let g=0;
 while(T.length<n&&g++<4000){const x=30+r()*(CW-60),y=24+r()*(CH-48);if(((x-CW/2)/(CW*.46))**2+((y-CH/2)/(CH*.44))**2>1)continue;if(T.some(t=>Math.hypot(t.x-x,t.y-y)<42))continue;T.push({x,y})}
 T.forEach((t,i)=>{t.id=i;t.n=CQ_NAMES[i];t.map=CQ_MAPS[(i*7+3)%CQ_MAPS.length];t.yl=CQ_YIELD[i%4];t.o=-1;t.cap=0});
 const civs=CKEYS.filter(k=>k!==SETUP.civ).sort(()=>r()-.5).slice(0,3);const F=[{civ:SETUP.civ,n:'You',alive:1},...civs.map(c=>({civ:c,n:CIVS[c].n,alive:1}))];
 CQ={seed:(r()*1e9)|0,T,F,turn:1,log:[],threat:null,over:0};cqPix=null;cqBuildPix();
 const far=(a,list)=>Math.min(...list.map(b=>Math.hypot(a.x-b.x,a.y-b.y)));const caps=[];for(let f=0;f<F.length;f++){let best=null,bd=-1;for(const t of T){if(t.o>=0)continue;const d=caps.length?far(t,caps):Math.hypot(t.x-CW*.25,t.y-CH*.75);if(d>bd){bd=d;best=t}}best.o=f;best.cap=1;caps.push(best)}
 for(let f=1;f<F.length;f++){const c=T.find(t=>t.cap&&t.o===f);for(const nb of c.nb.map(i=>T[i]).filter(t=>t.o<0).slice(0,2))nb.o=f}
 CQ.log.unshift(`Turn 1: ${kName()} claims ${T.find(t=>t.o===0).n}. Three kingdoms and many free lands surround you.`);cqSave()}
function cqBuildPix(){if(cqFor===CQ&&cqPix)return;cqFor=CQ;const T=CQ.T;const r=cqRand(CQ.seed);cqPix=new Int16Array(CW*CH).fill(-1);
 const noise=(x,y)=>Math.sin(x*.09+CQ.seed%7)*Math.cos(y*.11)*6+Math.sin((x+y)*.05)*4;
 for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const e=((x-CW/2)/(CW*.48))**2+((y-CH/2)/(CH*.46))**2+noise(x,y)*.012;if(e>1)continue;let b=-1,bd=1e9;for(const t of T){const d=(x-t.x)**2+(y-t.y)**2+noise(x*1.3,y*1.7)*30;if(d<bd){bd=d;b=t.id}}cqPix[y*CW+x]=b}
 for(const t of T)t.nb=[];for(let y=0;y<CH-1;y++)for(let x=0;x<CW-1;x++){const a=cqPix[y*CW+x];for(const b of [cqPix[y*CW+x+1],cqPix[(y+1)*CW+x]]){if(a>=0&&b>=0&&a!==b&&!T[a].nb.includes(b)){T[a].nb.push(b);T[b].nb.push(a)}}}}
const FCOL=['#3f7fd8','#d84a3a','#e0b020','#3aa060'];
function cqDraw(){const cv=$('#cqMap');const g=cv.getContext('2d');cqBuildPix();const sc=cv.width/CW;const img=g.createImageData(CW,CH);const T=CQ.T;
 const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
 for(let i=0;i<CW*CH;i++){const id=cqPix[i];let c;if(id<0){c=[38,72,110];const y=(i/CW)|0,x=i%CW;if(((x*7+y*13)%23)===0)c=[52,90,130]}else{const t=T[id];c=t.o<0?[150,140,110]:hex(FCOL[t.o]);const x=i%CW,y=(i/CW)|0;const edge=(x>0&&cqPix[i-1]!==id)||(y>0&&cqPix[i-CW]!==id)||(x<CW-1&&cqPix[i+1]!==id)||(y<CH-1&&cqPix[i+CW]!==id);
  const sh=.78+.22*Math.sin(x*.3+y*.2)*Math.cos(y*.27);c=edge?[40,28,18]:c.map(v=>v*sh*(cqSel===id?1.18:1));if(CQ.threat&&CQ.threat.tid===id&&!edge&&((x+y)>>2)%2)c=[200,40,30]}img.data.set([c[0],c[1],c[2],255],i*4)}
 const tmp=document.createElement('canvas');tmp.width=CW;tmp.height=CH;tmp.getContext('2d').putImageData(img,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);g.drawImage(tmp,0,0,cv.width,cv.height);
 g.textAlign='center';for(const t of T){const x=t.x*sc,y=t.y*sc;if(t.cap){g.fillStyle='#2a1a0c';g.fillRect(x-7,y-16,14,10);for(let k=-7;k<7;k+=4)g.fillRect(x+k,y-19,2.5,3);g.fillStyle=FCOL[t.o]||'#ccc';g.fillRect(x-1,y-26,1.5,8);g.fillRect(x+.5,y-26,6,4)}
  g.font=`700 ${Math.round(16*sc/2.4)}px Cinzel,serif`;g.fillStyle='rgba(0,0,0,.55)';g.fillText(t.n,x+1,y+7);g.fillStyle="#fff6e0";g.fillText(t.n,x,y+6);g.font=`${Math.round(12*sc/2.4)}px system-ui`;g.fillStyle='#fff6e0cc';g.fillText(MAPS[t.map]?MAPS[t.map].n:"",x,y+22)}}
let cqSel=-1;
function showConquest(){if(!CQ){cqStart();return}cqBuildPix();$('#cqScr').hidden=false;$('#cqMap').style.display='';const cv=$('#cqMap');const land=innerWidth>innerHeight;const w=Math.min(land?innerWidth*.6:innerWidth*.9,(land?innerHeight*.8:innerHeight*.45)*CW/CH,1000);cv.width=Math.round(w*2);cv.height=Math.round(cv.width*CH/CW);cv.style.width=w+'px';cv.style.height=(w*CH/CW)+'px';$('#cqScr .cqrow').classList.toggle('land',land);cqUI()}
function cqStart(){$('#cqScr').hidden=false;$('#cqMap').style.display='none';$('#cqInfo').innerHTML=`<p>Conquer the realm one battle at a time. You start with one land as the ${CIVS[SETUP.civ].n}; three rival kingdoms and many free lands surround you. Attack lands that border yours; rivals expand and strike back between your turns.</p><button class="big" id="cqGo">Begin the conquest</button>`;$('#cqMap').getContext('2d').clearRect(0,0,9999,9999);$('#cqGo').onclick=()=>{cqNew();showConquest()}}
function cqUI(){cqDraw();const T=CQ.T,F=CQ.F;const own=f=>T.filter(t=>t.o===f).length;
 let h=`<div class="cqF">${F.map((f,i)=>`<span style="color:${FCOL[i]}">■</span> ${i?f.n:kName()} ${f.alive?own(i):'✝'}`).join(' · ')} · <span style="color:#968c6e">■</span> Free lands ${own(-1)}</div>`;
 if(CQ.over)h+=`<p class="goal">${CQ.over===1?'👑 The realm is yours! The conquest is complete.':'💀 Your capital has fallen. The conquest is lost.'}</p><button class="big" id="cqNewBtn">Start a new conquest</button>`;
 else{if(CQ.threat){const t=T[CQ.threat.tid],f=F[CQ.threat.by];h+=`<p class="goal">⚠ The ${f.n} march on ${t.n}! Defend it now, or it falls after your next battle.</p><button class="big" id="cqDef">Defend ${t.n}</button>`}
  const s=T[cqSel];if(s){const mine=s.o===0,adj=s.nb.some(i=>T[i].o===0);h+=`<p><b>${s.n}</b> · ${MAPS[s.map]?MAPS[s.map].n:s.map} · yields extra ${s.yl} · ${s.o<0?'free land':s.o===0?'yours':'held by the '+F[s.o].n}${s.cap?' (capital)':''}</p>`;
   if(!mine&&adj)h+=`<button class="big" id="cqAtk">Attack ${s.n}</button>`;else if(!mine)h+=`<p class="sub">Not next to your lands yet.</p>`}else h+='<p class="sub">Tap a land next to yours to attack it.</p>'}
 h+=`<details><summary>Chronicle of the conquest</summary>${CQ.log.slice(0,12).map(l=>`<p class="sub">${l}</p>`).join('')}</details>`;$('#cqInfo').innerHTML=h;
 const b=$('#cqAtk');if(b)b.onclick=()=>cqBattle(cqSel,'attack');const d=$('#cqDef');if(d)d.onclick=()=>cqBattle(CQ.threat.tid,'defend');const nb=$('#cqNewBtn');if(nb)nb.onclick=()=>{CQ=null;cqSave();cqStart()}}
$('#cqMap').addEventListener('pointerdown',e=>{if(!CQ)return;const cv=$('#cqMap'),r=cv.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)/r.width*CW),y=Math.floor((e.clientY-r.top)/r.height*CH);const id=cqPix&&cqPix[y*CW+x];cqSel=id>=0?id:-1;cqUI()});
function cqBattle(tid,mode){const t=CQ.T[tid],foe=mode==='defend'?CQ.threat.by:t.o;const F=CQ.F;const own=CQ.T.filter(x=>x.o===0);const bonus={food:0,wood:0,gold:0,stone:0};for(const x of own)bonus[x.yl]+=40;
 const fsize=foe>0?CQ.T.filter(x=>x.o===foe).length:1;const civ=foe>0?F[foe].civ:CKEYS.filter(k=>k!==F[0].civ)[(tid*5)%(CKEYS.length-1)];$('#cqScr').hidden=true;
 launch({civ:F[0].civ,map:t.map,size:t.cap?'m':'s',rivals:1,diff:foe<0?0:Math.min(2,1+(fsize>=5?1:0)+(t.cap?1:0)),peace:mode==='defend'?2:4,vmode:'conquest',res:'std',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1,rcivs:[civ],wild:true},()=>{
  S.conq={tid,mode,foe};for(const k in bonus)P[0].res[k]+=Math.min(400,bonus[k]);if(t.cap&&foe>0){const tc=blds.find(b=>b.o===1&&b.type==='tc');if(tc)fortressWalls(tc)}
  toast(mode==='defend'?`Defend ${t.n}! Destroy the invaders.`:`The battle for ${t.n} begins! Your lands send ${Object.entries(bonus).filter(e=>e[1]).map(e=>'+'+Math.min(400,e[1])+' '+e[0]).join(', ')||'their best wishes'}.`,'good')})}
function cqResult(win){const c=S.conq;if(!c||!CQ)return;S.conq=null;const t=CQ.T[c.tid],F=CQ.F;
 if(c.mode==='attack'){if(win){const was=t.o;t.o=0;CQ.log.unshift(`Turn ${CQ.turn}: ${kName()} conquered ${t.n}${was>0?' from the '+F[was].n:''}.`);if(was>0&&t.cap){F[was].alive=0;for(const x of CQ.T)if(x.o===was)x.o=-1;CQ.log.unshift(`The ${F[was].n} kingdom collapsed when ${t.n} fell.`)}}else CQ.log.unshift(`Turn ${CQ.turn}: our attack on ${t.n} failed.`)}
 else{if(win){CQ.log.unshift(`Turn ${CQ.turn}: we held ${t.n} against the ${F[c.foe].n}.`)}else{t.o=c.foe;CQ.log.unshift(`Turn ${CQ.turn}: ${t.n} fell to the ${F[c.foe].n}.`)}CQ.threat=null}
 if(CQ.threat&&c.mode==='attack'){const th=CQ.T[CQ.threat.tid];th.o=CQ.threat.by;CQ.log.unshift(`Undefended, ${th.n} fell to the ${F[CQ.threat.by].n}.`);CQ.threat=null}
 cqAITurn();CQ.turn++;cqCheck();cqSave()}
function cqAITurn(){const T=CQ.T,F=CQ.F;for(let f=1;f<F.length;f++){if(!F[f].alive)continue;const mine=T.filter(t=>t.o===f);if(!mine.length){F[f].alive=0;continue}if(Math.random()<.3)continue;
 const targets=[...new Set(mine.flatMap(t=>t.nb))].map(i=>T[i]).filter(t=>t.o!==f);if(!targets.length)continue;targets.sort((a,b)=>(a.o<0?0:1)-(b.o<0?0:1)+Math.random()-.5);const tg=targets[0];
 if(tg.o<0){tg.o=f;CQ.log.unshift(`The ${F[f].n} seized the free land of ${tg.n}.`)}else if(tg.o===0){if(!CQ.threat&&!(tg.cap&&T.filter(t=>t.o===0).length>1&&Math.random()<.5))CQ.threat={tid:tg.id,by:f}}
 else{const a=mine.length,d=T.filter(t=>t.o===tg.o).length;if(Math.random()<a/(a+d)){const was=tg.o;tg.o=f;CQ.log.unshift(`The ${F[f].n} took ${tg.n} from the ${F[was].n}.`);if(tg.cap){F[was].alive=0;for(const x of T)if(x.o===was)x.o=-1;CQ.log.unshift(`The ${F[was].n} kingdom was destroyed.`)}}}}}
function cqCheck(){const T=CQ.T;for(let f=1;f<CQ.F.length;f++)if(!T.some(t=>t.o===f&&t.cap))CQ.F[f].alive=0;if(!T.some(t=>t.o===0&&t.cap))CQ.over=2;else if(CQ.F.slice(1).every(f=>!f.alive))CQ.over=1}
$('#cqBtn').onclick=showConquest;$('#cqClose').onclick=()=>{$('#cqScr').hidden=true};

/* ---------- pass-and-play: two players share one phone, taking timed turns ---------- */
function hotSetup(){SETUP.hot=1;return;if(!S||!(SETUP.hot===2)||S.spectate||S.mission||S.tut||S.daily||S.conq)return;const p2=P[1];if(!p2)return;
 P[0].hid=1;p2.hid=2;p2.ai=null;p2.team=null;P[0].team=P[0].team==null?null:P[0].team;S.hot={len:SETUP.hotT||60,left:SETUP.hotT||60,cur:1,exp:{},turn:1};
 toast(`Pass-and-play: Player 1 (${P[0].civN}) goes first. Turns last ${S.hot.len} seconds.`,'good')}
function swapSlots(a,b){if(a===b)return;const sw=v=>v===a?b:v===b?a:v;[P[a],P[b]]=[P[b],P[a]];P[a].i=a;P[b].i=b;
 for(const u of units){u.o=sw(u.o);if(u.task&&u.task.o!=null)u.task.o=sw(u.task.o)}for(const x of blds){x.o=sw(x.o);if(x.capBy!=null)x.capBy=sw(x.capBy)}for(const p of projs)p.o=sw(p.o);
 if(S.sites)for(const s of S.sites){if(s.o>=0)s.o=sw(s.o);if(s.cby>=0)s.cby=sw(s.cby)}
 if(S.truceT){const t=S.truceT.slice();for(let i=0;i<4;i++)for(let j=0;j<4;j++)S.truceT[sw(i)*4+sw(j)]=t[i*4+j]}
 if(typeof overM!=='undefined'&&overM)for(let i=0;i<overM.length;i++)if(overM[i])overM[i]=sw(overM[i]-1)+1;
 [PCOL[a],PCOL[b]]=[PCOL[b],PCOL[a]];sprC.clear();uC.clear();aC.clear();if(typeof farmC!=='undefined')farmC.clear();for(const u of units)u._sp=null;
 for(const k of ['plague','fest','drought']){if(S[k]){const o={};for(const x in S[k])o[sw(+x)]=S[k][x];S[k]=o}}}
function hotTick(dt){if(!S||!S.hot||!running||paused||S.hot.wait)return;S.hot.left-=dt;const el=$('#hotClock');if(el){el.hidden=false;el.textContent=`P${S.hot.cur} · ${Math.max(0,Math.ceil(S.hot.left))}s`;el.classList.toggle('low',S.hot.left<10)}
 if(S.hot.left<=0)hotHandoff()}
function hotHandoff(){const h=S.hot;const nx=h.cur===1?2:1;const slot=P.findIndex(p=>p.hid===nx);if(slot<0){h.left=h.len;return}
 h.exp[h.cur]=Array.from(explored).map(v=>v?1:0).join('');sel=[];placing=null;cmdMode=null;h.wait=1;paused=true;$('#hotScr').hidden=false;$('#hotTitle').textContent=`Player ${nx}'s turn`;
 $('#hotTxt').textContent=`Pass the phone to Player ${nx} (${P[slot].civN}). Player ${h.cur}, no peeking!`;
 $('#hotGo').onclick=()=>{swapSlots(0,slot);const ex=h.exp[nx];if(ex){for(let i=0;i<N;i++)explored[i]=ex.charCodeAt(i)===49?1:0}else explored.fill(0);h.cur=nx;h.left=h.len;h.turn++;h.wait=0;
  try{makeIcons(P[0].style)}catch(e){}if(typeof computeFog==='function')computeFog();terrDirty=true;panelDirty=true;lastSig='';lastAtk=null;const tc=blds.find(b=>b.o===0&&(b.type==='tc'||b.type==='castle'))||units.find(u=>u.o===0);if(tc)centerOn(tc.x+(tc.w||0)/2,tc.y+(tc.h||0)/2);
  {const hc=$('#hudArms');if(hc)hc.style.display='none'}$('#hotScr').hidden=true;paused=false;toast(`Player ${nx}: your turn! ${h.len} seconds.`,'good')}}
function hotEnd(){if(!S.hot)return false;const alive=P.filter(p=>p.hid&&p.alive!==false);if(alive.length===1){const w=alive[0];if(w.i!==0){swapSlots(0,w.i)}endGame(true,`Player ${w.hid} (${w.civN}) wins the pass-and-play match!`);return true}return false}

/* ---------- special abilities ---------- */
const ABIL={charge:{n:'Charge',cd:40,dur:6,ic:'st_agg',d:'Speed +60% and harder first hit',c:'#e8a030'},wall:{n:'Shield wall',cd:45,dur:10,ic:'st_hold',d:'+4/+6 armor, half speed',c:'#6ab0e8'},
 volley:{n:'Volley',cd:40,dur:8,ic:'amove',d:'Arrows hit an area for +40%',c:'#e85a3a'},heal:{n:'Healing aura',cd:50,dur:10,ic:'u_monk',d:'Heals nearby troops',c:'#7ae87a'},
 inspire:{n:'Inspire',cd:60,dur:15,ic:'st_agg',d:'Troops nearby +20% attack and healed',c:'#f2cf6a'},cry:{n:'Battle cry',cd:60,dur:5,ic:'st_agg',d:'Nearby enemies flee in terror',c:'#c060e0'},
 cover:{n:'Take cover',cd:40,dur:12,ic:'st_hold',d:'+3/+6 armor, half speed',c:'#6ab0e8'},digin:{n:'Dig in',cd:35,dur:25,ic:'st_hold',d:'Cannot move; +3/+6 armor and +40% attack',c:'#b0b0b0'},
 demo:{n:'Demolition',cd:60,dur:1,ic:'amove',d:'Blows up part of an enemy building next to the commando',c:'#e85a3a'},sortie:{n:'Fighter',cd:30,dur:1,ic:'u_fighter',d:'Launches a fighter from the deck (costs the price of the plane)',c:'#6ab0e8'},strike:{n:'Bomber',cd:45,dur:1,ic:'u_bomber',d:'Launches a bomber from the deck (costs the price of the plane)',c:'#e8a030'},
 paradrop:{n:'Paradrop',cd:50,dur:1,ic:'u_infantry',d:'Drops 5 paratroopers under the plane (300 food, 150 gold)',c:'#9fd0ff'},
 brace:{n:'Brace',cd:45,dur:12,ic:'st_hold',d:'Siege engine +3 range while braced, cannot move',c:'#b0b0b0'}};
const COVER_U={infantry:1,smg:1,marine:1,rifleman:1};const planeOf=(p,t)=>{let n=0;while(p.upg&&p.upg[t]&&n++<12)t=p.upg[t];return t};
function demoTarget(u){let best=null,bd=1e9;for(const b of blds){if(!isEnemy(u.o,b.o)||b.dead)continue;const d=B[b.type];if(d.road||d.flat)continue;const dx=Math.max(b.x-u.x,0,u.x-(b.x+d.w)),dy=Math.max(b.y-u.y,0,u.y-(b.y+d.h)),dd=Math.hypot(dx,dy);if(dd<2.2&&dd<bd){bd=dd;best=b}}return best}
function abilsOf(u){if(u.type==='carrier'&&u.o>=0)return ['sortie','strike'];const k=abilOf(u);return k?[k]:[]}
function abilOf(u){const d=ud(u);if(u.o<0)return null;if(u.type==='sniper')return null;if(u.type==='commando')return 'demo';if(u.type==='transport')return 'paradrop';if(u.type==='bazooka')return 'digin';if(COVER_U[u.type])return 'cover';if(u.type==='carrier')return 'sortie';if(d.hero)return (U[u.type]&&Object.keys(U).indexOf(u.type)%2)?'cry':'inspire';if(u.type==='mangonel'||u.type==='treb'||u.type==='bombard'||u.type==='fieldgun'||u.type==='artillery'||u.type==='howitzer'||u.type==='rocket')return 'brace';return {cav:'charge',inf:'wall',arc:'volley',mon:'heal'}[d.tag]||null}
const abOn=(u,k)=>u.ab&&u.ab.k===k&&u.ab.until>S.t;
function useAbil(u,k){if(abilsOf(u).indexOf(k)<0)return false;const A=ABIL[k];
 if(k==='sortie'||k==='strike'){const cdK=k==='sortie'?'abCd':'abCd2';if((u[cdK]||0)>S.t)return false;const p=P[u.o],t=k==='sortie'?planeOf(p,'biplane'):'bomber';if(!U[t]||p.phase<U[t].ph)return false;const c=costOf(p,U[t].cost,'u',t);if(!afford(p,c)){if(u.o===0)toast('Not enough resources to launch a '+U[t].n+'.','bad');return false}if(p.pop>=p.popCap){if(u.o===0)toast('Population is full.','bad');return false}
  pay(p,c);const pl=mkUnit(t,u.o,u.x+(Math.random()-.5),u.y+(Math.random()-.5));if(pl){pl.hp=uMaxHp(pl);p.pop++}u[cdK]=S.t+A.cd;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:A.c});return true}
 if((u.abCd||0)>S.t)return false;
 if(k==='paradrop'){if(u.gnd||(u.alt!=null&&u.alt<1)){if(u.o===0)toast('Paratroopers jump from a plane in the air. Fly it over the target first.','bad');return false}const p=P[u.o],c={food:300,gold:150};let dx=u.x,dy=u.y,okG=false;for(let r=0;r<=3&&!okG;r++)for(let yy=-r;yy<=r&&!okG;yy++)for(let xx=-r;xx<=r;xx++){const X=(u.x|0)+xx,Y=(u.y|0)+yy;if(X<2||Y<2||X>=W-2||Y>=H-2)continue;const i=Y*W+X;if(ter[i]!==1&&!block[i]){dx=X+.5;dy=Y+.5;okG=true;break}}if(!okG){if(u.o===0)toast('Paratroopers need open ground below.','bad');return false}if(!afford(p,c)){if(u.o===0)toast('A drop costs 300 food and 150 gold.','bad');return false}if(p.pop+5>p.popCap){if(u.o===0)toast('Not enough houses for 5 more soldiers.','bad');return false}
  pay(p,c);const t=eraType(p,p.phase>=9?'smg':'infantry');let n=0;for(let j=0;j<5;j++){const a=j*1.26,x0=clamp(dx+Math.cos(a)*.9,1,W-2),y0=clamp(dy+Math.sin(a)*.9,1,H-2),q=(y0|0)*W+(x0|0),bad=ter[q]===1||block[q],x=bad?dx:x0,y=bad?dy:y0;const s=mkUnit(t,u.o,x,y);if(s){n++;s.drop=S.t+1.6;fx.push({k:'chute',x,y,t:0,life:1.6})}}calcPop(p);u.abCd=S.t+A.cd;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:A.c});if(u.o===0)sfx('ready');return n>0}
 if(k==='demo'){if(peace()){if(u.o===0)toast('Ceasefire! No fighting until it ends.','bad');return false}const b=demoTarget(u);if(!b){if(u.o===0)toast('Stand next to an enemy building first.','bad');return false}hit(b,650,u.o,u.id);const d=B[b.type];fx.push({k:'ring',x:b.x+d.w/2,y:b.y+d.h/2,t:0,life:1,c:A.c});fx.push({k:'dust',x:b.x+d.w/2,y:b.y+d.h/2,t:0,life:1,s:1.6});fx.push({k:'boom',x:b.x+d.w/2,y:b.y+d.h/2,t:0,life:.9,s:2});sfx('thud',b.x,b.y)}
u.ab={k,until:S.t+A.dur};u.abCd=S.t+A.cd;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:A.c});
 if(k==='cry'){for(const e of units)if(isEnemy(u.o,e.o)&&!e.gar&&!ud(e).hero&&Math.hypot(e.x-u.x,e.y-u.y)<6){e.flee=S.t+A.dur;const dx=e.x-u.x,dy=e.y-u.y,L=Math.hypot(dx,dy)||1;e.task={k:'move',x:clamp(e.x+dx/L*6,1,W-2),y:clamp(e.y+dy/L*6,1,H-2)};e.path=null}}
 if(k==='inspire')for(const f of units)if(f.o===u.o&&!f.gar&&Math.hypot(f.x-u.x,f.y-u.y)<8){f.insp=S.t+A.dur;f.hp=Math.min(uMaxHp(f),f.hp+uMaxHp(f)*.15)}
 if(k==='brace'){u.task=null;u.path=null}return true}
function abilAct(k){const us=sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0);let n=0,wait=1e9;const one=k==='sortie'||k==='strike'||k==='demo',cdK=k==='strike'?'abCd2':'abCd';for(const u of us){if(abilsOf(u).indexOf(k)<0)continue;if((u[cdK]||0)>S.t){wait=Math.min(wait,u[cdK]-S.t);continue}if(useAbil(u,k)){n++;if(k==='sortie'||k==='strike')break}else if(one&&k!=='demo'){wait=-1;break}else if(k==='demo')wait=-1}
 if(n){sfx(k==='charge'||k==='cry'?'horn':k==='heal'||k==='inspire'?'built':'clang');if(us[0])voice('atk',us[0]);panelDirty=true}else if(wait>=0)toast(wait<1e9?`${ABIL[k].n} is ready in ${Math.ceil(wait)} s.`:'None of these units can do that.','bad')}
function abilButtons(es){const ks={};for(const u of es){if(u.k!=='u'||u.o!==0)continue;for(const k of abilsOf(u)){const r=Math.max(0,(u[k==='strike'?'abCd2':'abCd']||0)-S.t);if(!(k in ks)||r<ks[k])ks[k]=r}}
 return Object.entries(ks).map(([k,r])=>{if(k==='sortie'||k==='strike'){const t=k==='sortie'?planeOf(P[0],'biplane'):'bomber',c=costOf(P[0],U[t].cost,'u',t);return btn('abil:'+k,'u_'+t,U[t].n,r>0?null:c,r<=0&&afford(P[0],c),'',r>0?Math.ceil(r)+'s':'')}return btn('abil:'+k,ABIL[k].ic,ABIL[k].n,null,r<=0,r<=0?'ok':'',r>0?Math.ceil(r)+'s':'Ready')}).join('')}
/* minefields: the first enemy on the ground to cross sets them off */
function mineTick(){for(const b of blds.filter(b=>B[b.type].mine&&!B[b.type].smine)){if(b.built<1||b.dead)continue;const cx=b.x+.5,cy=b.y+.5;let trip=null,dig=null;for(const u of units){if(u.gar||u.air||u.nav||!isEnemy(b.o,u.o))continue;if(U[u.type].eng){/* an engineer finds the mine, walks to it when he has nothing else to do, and digs it up */const d=Math.hypot(u.x-cx,u.y-cy);if(d<5.5){b.rev=b.rev||{};b.rev[u.o]=S.t+10;if(d<1.8)dig=u;else if(!u.task&&!(u.engT>S.t)){u.engT=S.t+4;u.task={k:'move',x:cx+.3,y:cy+.3};u.path=null}}continue}if(Math.abs(u.x-cx)<.75&&Math.abs(u.y-cy)<.75){trip=u;break}}
  if(dig&&!trip){b.dug=(b.dug||0)+1;dig.work=1;if(b.dug>=3){fx.push({k:'dust',x:cx,y:cy,t:0,life:.8,s:.9});if(dig.o===0)toast('Our engineers have lifted a mine.','good',{x:cx,y:cy});else if(b.o===0)toast('Enemy engineers are lifting our mines.','bad',{x:cx,y:cy});kill(b,null,true)}continue}
  if(!trip||peace())continue;for(const u of units.slice()){if(u.gar||u.air||u.dead||!isEnemy(b.o,u.o))continue;const d=Math.hypot(u.x-cx,u.y-cy);if(d<1.7)hit(u,(ud(u).tag==='sie'?260:170)*(1-d/2.6),b.o,b.id)}
  fx.push({k:'boom',x:cx,y:cy,t:0,life:.9,s:1.6});fx.push({k:'dust',x:cx,y:cy,t:0,life:1,s:1.3});sfx('boom',cx,cy);if(trip.o===0)toast('Mines! Our troops have walked into a minefield.','bad',{x:cx,y:cy});else if(b.o===0)toast('An enemy set off our mines.','good',{x:cx,y:cy});kill(b,null,true)}}
function airBase(u){let best=null,bd=1e9;for(const c of units)if(c.o===u.o&&c.type==='carrier'&&!c.dead){const d=Math.hypot(c.x-u.x,c.y-u.y);if(d<bd){bd=d;best={x:c.x,y:c.y}}}for(const b of blds)if(b.o===u.o&&b.type==='airfield'&&b.built>=1){const d=Math.hypot(b.x+b.w/2-u.x,b.y+b.h/2-u.y);if(d<bd){bd=d;best={x:b.x+b.w/2,y:b.y+b.h/2}}}return best&&{...best,d:bd}}
/* sorties: planes carry fuel for about a minute and a half away from an airfield or carrier, then fly home, refuel and go back to what they were doing */
const AIRFUEL={biplane:70,fighter:90,bomber:100,transport:110};
function airTick(){const dt=DT*20;for(const u of units.slice()){if(!u.air||u.dead)continue;const mx=uMaxHp(u),fm=AIRFUEL[u.type]||0,b=airBase(u),going=u.task&&u.task.k==='move'&&u.task.rtb;
  /* wheels down: refuel and repair beside the hangar or on the deck, then go back to what we were doing */
  if(u.gnd){if(b&&b.d<5){if(u.hp<mx){u.hp=Math.min(mx,u.hp+mx*.06);if(S.tick%40===0)fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.6,c:'#7ae87a'})}if(fm)u.fuel=fm;if(u.rtb&&u.hp>=mx*.95){u.rtb=0;if(u.back){const e=u.back.k==='atk'?ents.get(u.back.id):1;if(e&&!e.dead){u.task=u.back;u.path=null}u.back=null}}}continue}
  if(u.fl)continue;
  if(b&&b.d<2.6&&(u.rtb||(fm&&u.fuel<=0))){/* home: land */u.rtb=1;u.task=null;u.path=null;landStart(u);continue}
  if(0){if(u.hp<mx){u.hp=Math.min(mx,u.hp+mx*.06);if(S.tick%40===0)fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.6,c:'#7ae87a'})}if(fm)u.fuel=fm;if(u.rtb&&u.hp>=mx*.95){u.rtb=0;if(u.back){const e=u.back.k==='atk'?ents.get(u.back.id):1;if(e&&!e.dead){u.task=u.back;u.path=null}u.back=null}}continue}
  if(fm){if(u.fuel==null)u.fuel=fm;u.fuel-=dt}const low=fm>0&&u.fuel<=0,hurt=u.hp<mx*.35&&(u.o!==0||!u.task||u.task.k==='atk');
  if(!low&&!hurt){if(u.hp>=mx&&!going)u.rtb=0;continue}if(going)continue;
  if(b){if(low&&u.task&&(u.task.k==='atk'||u.task.k==='patrol'))u.back=u.task;u.rtb=1;u.task={k:'move',x:b.x,y:b.y,rtb:1};u.path=null;if(low&&u.o===0&&!(airTick.t>S.t&&airTick.t<S.t+60)){airTick.t=S.t+25;toast('Aircraft low on fuel are flying home to refuel.')}}
  else if(low){u.hp-=mx*.05;if(u.o===0&&!(airTick.t2>S.t&&airTick.t2<S.t+90)){airTick.t2=S.t+40;toast('Our aircraft are out of fuel with no airfield or carrier to land on!','bad',{x:u.x,y:u.y})}if(u.hp<=0)kill(u,null)}}}
function abilTick(){if(!S)return;if(S.tick%20===0)airTick();for(const u of units){if(u.type!=='sniper'&&u.type!=='submarine')continue;const sb=u.type==='submarine';let seen=false;for(const e of units){if(!isEnemy(u.o,e.o)||e.gar)continue;/* sonar and aircraft find a submarine from farther off */const r=sb?(U[e.type].sonar?7:e.air&&e.type!=='transport'?4.5:2.5):3;if(Math.abs(e.x-u.x)<r&&Math.abs(e.y-u.y)<r){seen=true;break}}if(!seen)for(const b of blds){if(!isEnemy(u.o,b.o)||b.built<1)continue;const d=B[b.type];if(!(d.arr||b.type==='outpost'||b.type==='radar'))continue;const r=b.type==='radar'?9:4;if(Math.abs(b.x+d.w/2-u.x)<r&&Math.abs(b.y+d.h/2-u.y)<r){seen=true;break}}u.seen=seen}
 if(S.tick%20===0&&sel.some(id=>{const u=ents.get(id);return u&&u.k==='u'&&u.abCd>S.t-1}))panelDirty=true;for(const u of units){if(!u.ab)continue;if(u.ab.until<=S.t){u.ab=null;continue}
  if(u.ab.k==='heal')for(const f of units){if(f.gar||isEnemy(u.o,f.o)||ud(f).tag==='sie'||ud(f).tag==='shp')continue;if(Math.abs(f.x-u.x)>4||Math.abs(f.y-u.y)>4)continue;const mx=uMaxHp(f);if(f.hp<mx){f.hp=Math.min(mx,f.hp+1.5);if(Math.random()<.15)fx.push({k:'ring',x:f.x,y:f.y,t:0,life:.5,c:'#7ae87a'})}}}
 /* computer players use abilities too */
 if(S.tick%40!==0)return;for(const u of units){if(u.o===0&&!S.spectate&&!(S.hot))continue;const p=P[u.o];if(!p||(!p.ai&&!S.spectate))continue;if(u.type==='carrier'){const wing=units.filter(e=>e.o===u.o&&e.air).length,cars=units.filter(e=>e.o===u.o&&e.type==='carrier').length;if(wing<cars*3&&p.res.gold>900)useAbil(u,Math.random()<.6?'sortie':'strike');continue}const k=abilOf(u);if(!k||(u.abCd||0)>S.t)continue;
  if(k==='paradrop')continue;/* airborneTick (p6c_ferry.js) flies the drops */
  const t=u.task&&u.task.k==='atk'&&ents.get(u.task.id);const near=(r)=>units.filter(e=>isEnemy(u.o,e.o)&&!e.gar&&Math.abs(e.x-u.x)<r&&Math.abs(e.y-u.y)<r).length;
  if(k==='charge'&&t&&Math.hypot(t.x-u.x,t.y-u.y)>2.5)useAbil(u,k);else if(k==='wall'&&near(5)>=3&&u.hp<uMaxHp(u)*.8)useAbil(u,k);else if(k==='volley'&&t&&near(7)>=4)useAbil(u,k);
  else if(k==='heal'&&units.some(f=>f.o===u.o&&f.hp<uMaxHp(f)*.6&&Math.hypot(f.x-u.x,f.y-u.y)<4))useAbil(u,k);else if((k==='inspire'||k==='cry')&&near(6)>=5)useAbil(u,k);else if(k==='brace'&&t&&t.k==='b')useAbil(u,k);else if(k==='demo'&&demoTarget(u))useAbil(u,k);else if(k==='cover'&&near(8)>=3&&u.hp<uMaxHp(u)*.8)useAbil(u,k);else if(k==='digin'&&t&&t.k==='u'&&ud(t).tag==='sie'&&Math.hypot(t.x-u.x,t.y-u.y)<uRng(u))useAbil(u,k)}}
function abilFx(g,u,p){if(!u.ab||u.ab.until<=S.t)return;const A=ABIL[u.ab.k];const t=performance.now()/1000;g.strokeStyle=A.c;g.globalAlpha=.55+.25*Math.sin(t*6);g.lineWidth=1.6;g.beginPath();g.ellipse(p[0],p[1],9,4,0,0,7);g.stroke();
 if(u.ab.k==='wall'){g.fillStyle='#6ab0e8';g.globalAlpha=.75;g.beginPath();g.moveTo(p[0]-4,p[1]-46);g.lineTo(p[0]+4,p[1]-46);g.lineTo(p[0]+4,p[1]-41);g.lineTo(p[0],p[1]-38);g.lineTo(p[0]-4,p[1]-41);g.fill()}
 if(u.ab.k==='charge'&&u.mv){g.fillStyle='rgba(140,120,90,.35)';for(let k=0;k<3;k++){g.beginPath();g.arc(p[0]-u.face*(8+k*6),p[1]-2,4+k*2,0,7);g.fill()}}g.globalAlpha=1}

/* ---------- building interiors: tap a building, look inside ---------- */
const INSIDE={house:'Home',tc:'Great Hall',castle:'Throne Room',barracks:'Training Yard',smith:'Forge',market:'Market Hall',temple:'Chapel',stable:'Stables',farmstead:'Granary',storehouse:'Storehouse',dock:'Boathouse',workshop:'Siege Workshop',range:'Archery Range',tower:'Tower Guardroom',sentry:'Watch Post',wonder:'Grand Hall',cathedral:'Cathedral'};
let inRAF=0,inB=null;
function showInside(b){inB=b;$('#inTitle').textContent=(INSIDE[b.type]||B[b.type].n)+(b.o===0&&PROF.name?' · '+PROF.name:'');$('#inScr').hidden=false;const cv=$('#inCv');const w=Math.min(innerWidth*.9,760),h=Math.min(innerHeight*.62,w*.56);cv.style.width=w+'px';cv.style.height=h+'px';cv.width=w*2;cv.height=h*2;
 cancelAnimationFrame(inRAF);const loop=t=>{if($('#inScr').hidden)return;drawInside(cv.getContext('2d'),cv.width,cv.height,b,t/1000);inRAF=requestAnimationFrame(loop)};inRAF=requestAnimationFrame(loop)}
$('#inClose').onclick=()=>{$('#inScr').hidden=true;cancelAnimationFrame(inRAF)};
function fig(g,x,y,s,o){const{body='#6a4a3a',skin='#e0b890',hat=null,t=0,act='idle',fem=false,hold=null,crown=false,beard=false}=o||{};g.save();g.translate(x,y);g.scale(s,s);
 const bob=act==='walk'?Math.abs(Math.sin(t*6))*1.5:0,arm=act==='hammer'?Math.sin(t*7)*0.9:act==='wave'?Math.sin(t*4)*.5:act==='stir'?Math.sin(t*3)*.4:0;
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,0,9,2.5,0,0,7);g.fill();g.fillStyle='#3a2a1a';if(act==='walk'){const st=Math.sin(t*6)*3;g.fillRect(-4+st,-12,3,12);g.fillRect(1-st,-12,3,12)}else{g.fillRect(-4,-12,3,12);g.fillRect(1,-12,3,12)}
 g.fillStyle=body;g.beginPath();if(fem){g.moveTo(-8,-2-bob);g.lineTo(8,-2-bob);g.lineTo(5,-26-bob);g.lineTo(-5,-26-bob)}else{g.moveTo(-6,-11-bob);g.lineTo(6,-11-bob);g.lineTo(6,-27-bob);g.lineTo(-6,-27-bob)}g.fill();
 g.save();g.translate(5,-25-bob);g.rotate(-.3+arm);g.fillStyle=body;g.fillRect(0,-1.5,3,13);g.fillStyle=skin;g.beginPath();g.arc(1.5,13,2,0,7);g.fill();if(hold==='hammer'){g.fillStyle='#5a3a20';g.fillRect(.5,12,2,9);g.fillStyle='#4a4a50';g.fillRect(-2,19,7,4)}else if(hold==='sword'){g.fillStyle='#c8ccd4';g.fillRect(.8,13,1.6,16)}else if(hold==='spoon'){g.fillStyle='#8a6a42';g.fillRect(.8,12,1.4,11)}else if(hold==='scroll'){g.fillStyle='#e8dcb8';g.fillRect(-2,11,8,4)}g.restore();
 g.save();g.translate(-5,-25-bob);g.rotate(.25);g.fillStyle=body;g.fillRect(-3,-1.5,3,12);g.fillStyle=skin;g.beginPath();g.arc(-1.5,11,2,0,7);g.fill();g.restore();
 g.fillStyle=skin;g.beginPath();g.arc(0,-32-bob,5.5,0,7);g.fill();g.fillStyle='#1a1410';g.fillRect(-2.5,-33-bob,1.3,1.3);g.fillRect(1.4,-33-bob,1.3,1.3);if(beard){g.fillStyle='#6a4a2a';g.beginPath();g.arc(0,-28.5-bob,4,0,Math.PI);g.fill()}
 if(fem){g.fillStyle='#e8dcc8';g.beginPath();g.arc(0,-34-bob,6,Math.PI,0);g.fill()}if(hat){g.fillStyle=hat;g.beginPath();g.arc(0,-34-bob,5.8,Math.PI,0);g.fill()}if(crown){g.fillStyle='#f2cf6a';g.beginPath();g.moveTo(-5,-36-bob);g.lineTo(-5,-41-bob);g.lineTo(-2.5,-38.5-bob);g.lineTo(0,-42-bob);g.lineTo(2.5,-38.5-bob);g.lineTo(5,-41-bob);g.lineTo(5,-36-bob);g.fill()}g.restore()}
function room(g,w,h,o){const{wall='#7a6a58',floor='#6a4a2e',stone=true,win=true,t=0}=o;const fy=h*.66;g.fillStyle=wall;g.fillRect(0,0,w,fy);
 if(stone){g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let y=0;y<fy;y+=h*.07){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();const off=(y/(h*.07))%2?w*.05:0;for(let x=off;x<w;x+=w*.1){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h*.07);g.stroke()}}}
 else{g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=3;for(let x=0;x<w;x+=w*.06){g.beginPath();g.moveTo(x,0);g.lineTo(x,fy);g.stroke()}g.fillStyle='#4a3020';g.fillRect(0,h*.08,w,h*.04)}
 const fg=g.createLinearGradient(0,fy,0,h);fg.addColorStop(0,floor);fg.addColorStop(1,shade(floor,-.35));g.fillStyle=fg;g.fillRect(0,fy,w,h-fy);g.strokeStyle='rgba(0,0,0,.15)';for(let x=-w;x<w*2;x+=w*.08){g.beginPath();g.moveTo(x,h);g.lineTo(w/2+(x-w/2)*.45,fy);g.stroke()}
 if(win){const wx=w*.72,wy=h*.12,ww=w*.1,wh=h*.24;const day=nightF?1-nightF():1;g.fillStyle=day>.5?'#a8d0f0':'#1a2a4a';g.beginPath();g.moveTo(wx,wy+wh);g.lineTo(wx,wy+ww/2);g.arc(wx+ww/2,wy+ww/2,ww/2,Math.PI,0);g.lineTo(wx+ww,wy+wh);g.fill();g.strokeStyle='#3a2a18';g.lineWidth=4;g.stroke();g.beginPath();g.moveTo(wx+ww/2,wy);g.lineTo(wx+ww/2,wy+wh);g.moveTo(wx,wy+wh*.55);g.lineTo(wx+ww,wy+wh*.55);g.stroke();
  if(day>.5){g.fillStyle='rgba(255,240,200,.12)';g.beginPath();g.moveTo(wx,wy+wh);g.lineTo(wx+ww,wy+wh);g.lineTo(wx+ww*2.4,h*.95);g.lineTo(wx-ww*.6,h*.95);g.fill()}}}
function hearth(g,x,y,s,t){g.fillStyle='#5a5048';g.fillRect(x-s*1.2,y-s*1.6,s*2.4,s*1.6);g.fillStyle='#1a1410';g.beginPath();g.arc(x,y-s*.5,s*.8,Math.PI,0);g.fillRect(x-s*.8,y-s*.5,s*1.6,s*.5);g.fill();
 for(let k=0;k<6;k++){const ph=(t*1.8+k/6)%1;g.globalAlpha=1-ph;g.fillStyle=ph<.4?'#ffd860':'#ff7a2a';g.beginPath();g.ellipse(x+Math.sin(t*5+k)*s*.25,y-s*.15-ph*s*.7,s*.18*(1-ph)+2,s*.28*(1-ph)+3,0,0,7);g.fill()}g.globalAlpha=1;
 const gl=g.createRadialGradient(x,y-s*.4,0,x,y-s*.4,s*4);gl.addColorStop(0,'rgba(255,170,80,.28)');gl.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=gl;g.fillRect(x-s*4,y-s*4.4,s*8,s*8)}
function inBanner(g,x,y,s,col,arms,t){g.fillStyle='#3a2a18';g.fillRect(x-s*.6,y,s*1.2,s*.12);g.fillStyle=col;g.beginPath();g.moveTo(x-s*.5,y+s*.1);g.lineTo(x+s*.5,y+s*.1);g.lineTo(x+s*.5,y+s*1.6+Math.sin(t*2)*s*.03);g.lineTo(x,y+s*1.35);g.lineTo(x-s*.5,y+s*1.6);g.fill();if(arms&&typeof armsCanvas==='function')g.drawImage(armsCanvas(18,22),x-s*.3,y+s*.35,s*.6,s*.73)}
function table(g,x,y,w,h){g.fillStyle='#6b4a2c';g.fillRect(x,y,w,h*.18);g.fillStyle='#4a3020';g.fillRect(x+w*.06,y+h*.18,w*.06,h*.82);g.fillRect(x+w*.88,y+h*.18,w*.06,h*.82)}
// Painted interiors: a painted backdrop per building, with the game's own painted people moving in it.
const INCAST={smith:[['villager','strike',.4,.8],['manatarms','idle',.72,.84],['villager','walk',.12,.93,.88]],
 house:[['villager','gentle',.33,.84],['villager','idle',.66,.87],['villager','walk',.2,.95,.8]],
 tc:[['king','idle',.5,.78],['spear','idle',.2,.86],['spear','idle',.8,.86],['villager','walk',.15,.95,.85]],
 castle:[['king','idle',.5,.76],['champ','idle',.28,.84],['champ','idle',.72,.84],['villager','walk',.2,.95,.8]],
 wonder:[['king','walk',.6,.82,.3],['monk','gentle',.25,.86],['champ','idle',.78,.86]],
 barracks:[['militia','melee',.4,.84],['spear','melee',.56,.84,-1],['longsword','idle',.82,.88],['manatarms','walk',.1,.95,.6]],
 range:[['archer','shoot',.3,.84],['archer','shoot',.48,.88],['elitearcher','idle',.82,.86]],
 stable:[['knight','walk',.2,.84,.7],['scout','idle',.75,.86],['villager','gentle',.4,.92]],
 market:[['villager','gentle',.3,.84],['villager','idle',.62,.86],['villager','walk',.1,.94,.9]],
 temple:[['monk','gentle',.5,.8],['villager','idle',.3,.88],['villager','idle',.7,.88]],cathedral:[['monk','gentle',.5,.8],['monk','idle',.3,.86],['villager','idle',.7,.88]],
 farmstead:[['villager','gentle',.35,.84],['villager','walk',.15,.94,.85]],storehouse:[['villager','strike',.4,.84],['villager','walk',.15,.94,.85]],
 dock:[['villager','gentle',.4,.84],['villager','walk',.15,.94,.8]],workshop:[['villager','strike',.35,.84],['villager','strike',.65,.86,-1]],
 tower:[['spear','idle',.35,.84],['archer','idle',.65,.86]],sentry:[['archer','idle',.45,.84]]};
function paintedInside(g,w,h,b,t){const ty=b.type==='cathedral'?'temple':b.type,civ=P[b.o]&&P[b.o].civ,reg=(typeof PEOPLE!=='undefined'&&PEOPLE[civ])||'west';
 const nm=['i_'+ty+'_'+reg,'i_'+ty].find(n=>typeof ARTS!=='undefined'&&ARTS.has(n));if(!nm)return false;const bg=artImg(nm);if(!bg)return false;
 const iw=bg.width,ih=bg.height,sc=Math.max(w/iw,h/ih);g.drawImage(bg,(w-iw*sc)/2,(h-ih*sc)/2,iw*sc,ih*sc);
 const cast=(INCAST[b.type]||[['villager','walk',.15,.92,.85]]).map((r,k)=>{const [type,mode,x0,y,x1]=r;let x=x0,f=1,ph=0;
  if(mode==='walk'){const span=Math.abs(x1-x0),T=span*w/(h*.3),q=((t+k*1.7)/T)%2;x=x0+(x1-x0)*(q<1?q:2-q);f=((q<1)===(x1>x0))?1:-1;ph=(t+k)*6.2832*.8}else{f=(x1===-1||x0>.55)?-1:1;ph=((t*1.1+k*.37)%1)}
  return{type,mode,x,y,f,ph}}).sort((a,c)=>a.y-c.y);
 for(const r of cast){const c=artSprite(unitArtName({type:r.type,o:b.o}),b.o);if(!c)continue;const H=h*.34*(r.type==='king'?1.08:1)*(ud({type:r.type}).tag==='cav'?1.25:1)*(r.y/.85),Hf=H/(c.bf||1),wd=c.width*Hf/c.height,x=r.x*w,y=r.y*h;
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,wd*.32,H*.05,0,0,7);g.fill();
  g.save();g.translate(x,y);g.scale(r.f,1);const quad=ud({type:r.type}).tag==='cav';
  if(r.mode==='walk')walkDraw(g,c,wd,Hf,-Hf*.97,quad,false,r.ph,true);else if(r.mode==='idle')g.drawImage(c,-wd/2,-Hf*.97,wd,Hf);else actDraw(g,c,wd,Hf,-Hf*.97,quad,r.mode,r.ph);g.restore()}
 const gl=g.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,h*.95);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(1,'rgba(10,5,0,.45)');g.fillStyle=gl;g.fillRect(0,0,w,h);return true}
function drawInside(g,w,h,b,t){g.clearRect(0,0,w,h);if(typeof SETS!=='undefined'&&paintedInside(g,w,h,b,t))return;const col=PCOL[b.o]||'#888',mine=b.o===0,s=h/120,fy=h*.66,ty=b.type,ph=P[b.o]?P[b.o].phase:0;const stone=ph>=2||['castle','tc','temple','tower','wonder','cathedral','smith'].includes(ty);
 const pal=['#c89a72','#e8c4a0','#a8784e','#8a5a3a'];const sk=k=>pal[(b.id+k)%4];const civ=P[b.o]?P[b.o].civ:'english';const tun=['#6a3a2a','#3a5a7a','#4a6a3a','#7a6a3a','#5a4a6a'];
 room(g,w,h,{wall:stone?'#8a8274':'#7a5c3c',floor:stone?'#6a6258':'#6a4a2e',stone,t});
 if(ty==='house'){hearth(g,w*.25,fy+4,s*14,t);table(g,w*.48,fy+s*2,w*.2,s*16);fig(g,w*.3,fy+s*30,s*1.05,{body:tun[1],skin:sk(0),fem:1,act:'stir',hold:'spoon',t});fig(g,w*.55,fy+s*26,s*1.1,{body:tun[0],skin:sk(1),beard:1,t});fig(g,w*.66,fy+s*32,s*.62,{body:tun[2],skin:sk(2),act:'walk',t});
  g.fillStyle='#8a6a42';g.fillRect(w*.8,fy+s*18,w*.1,s*8);g.fillStyle='#e8dcc8';g.fillRect(w*.81,fy+s*16,w*.08,s*3);g.fillStyle='#d8c090';for(let k=0;k<3;k++){g.beginPath();g.arc(w*.52+k*w*.05,fy+s*1.5,s*2,0,7);g.fill()}}
 else if(ty==='tc'||ty==='wonder'){for(let k=0;k<3;k++)inBanner(g,w*(.18+k*.2),h*.04,s*22,col,mine,t+k);hearth(g,w*.88,fy+4,s*12,t);table(g,w*.3,fy+s*4,w*.36,s*16);g.fillStyle='#f2cf6a';for(let k=0;k<6;k++){g.beginPath();g.arc(w*.38+k*w*.035,fy+s*3,s*1.6,0,7);g.fill()}
  fig(g,w*.36,fy+s*28,s*1.05,{body:tun[3],skin:sk(0),hold:'scroll',beard:1,t});fig(g,w*.6,fy+s*28,s*1.05,{body:col,skin:sk(1),act:'wave',t});fig(g,w*.78,fy+s*36,s*1,{body:tun[1],skin:sk(2),act:'walk',t})}
 else if(ty==='castle'){g.fillStyle='#7a1a1a';g.fillRect(w*.42,fy-s*2,w*.16,h-fy+s*2);for(let k=0;k<4;k++)inBanner(g,w*(.1+k*.24),h*.03,s*24,col,mine,t+k);g.fillStyle='#6b4a2c';g.fillRect(w*.45,fy-s*26,w*.1,s*30);g.fillStyle='#f2cf6a';g.fillRect(w*.45,fy-s*28,w*.1,s*3);
  fig(g,w*.5,fy+s*4,s*1.2,{body:'#7a1a2a',skin:sk(0),crown:1,beard:1,t});const ct=S&&S.court&&mine?courtTitle():'';if(ct){g.font=`700 ${s*6}px Cinzel,serif`;g.textAlign='center';g.fillStyle='#f2cf6a';g.fillText(ct,w*.5,h*.97)}
  for(const x of [.28,.72])fig(g,w*x,fy+s*30,s*1.1,{body:'#8a8e96',skin:sk(2),hat:'#9a9ea6',hold:'sword',t})}
 else if(ty==='barracks'||ty==='range'||ty==='tower'||ty==='sentry'){g.fillStyle='#6b4a2c';g.fillRect(w*.08,fy-s*30,w*.18,s*4);for(let k=0;k<5;k++){g.fillStyle='#8a8e96';g.fillRect(w*(.09+k*.034),fy-s*44,s*1.4,s*14)}
  if(ty==='range'){for(const x of [.7,.85]){g.fillStyle='#e8dcc8';g.beginPath();g.arc(w*x,fy-s*10,s*9,0,7);g.fill();g.fillStyle='#c0302a';g.beginPath();g.arc(w*x,fy-s*10,s*5,0,7);g.fill();g.fillStyle='#e8dcc8';g.beginPath();g.arc(w*x,fy-s*10,s*2,0,7);g.fill()}}
  else{g.fillStyle='#8a6a42';g.fillRect(w*.72,fy-s*4,s*3,s*30);g.fillStyle='#c8a870';g.beginPath();g.ellipse(w*.72+s*1.5,fy-s*10,s*6,s*9,0,0,7);g.fill()}
  for(let k=0;k<3;k++)fig(g,w*(.36+k*.12),fy+s*(26+k*4),s*1.05,{body:col,skin:sk(k),hat:'#8a8e96',hold:'sword',act:k===1?'hammer':'idle',t:t+k})}
 else if(ty==='smith'){g.fillStyle='#4a4440';g.fillRect(w*.08,fy-s*40,w*.22,s*44);const gl=.6+.4*Math.sin(t*3);g.fillStyle=`rgba(255,${120+60*gl|0},40,1)`;g.fillRect(w*.12,fy-s*14,w*.14,s*10);hearth(g,w*.19,fy-s*4,s*8,t);
  g.fillStyle='#3a3a40';g.fillRect(w*.48,fy+s*6,w*.12,s*6);g.fillRect(w*.51,fy+s*12,w*.06,s*10);fig(g,w*.44,fy+s*30,s*1.15,{body:'#5a4030',skin:sk(0),beard:1,act:'hammer',hold:'hammer',t});
  if(Math.sin(t*7)>.85)for(let k=0;k<8;k++){g.fillStyle='#ffd860';g.fillRect(w*.53+Math.cos(k)*s*10*Math.random(),fy+s*4-Math.random()*s*10,s*1.2,s*1.2)}
  for(let k=0;k<4;k++){g.fillStyle='#9a9ea6';g.fillRect(w*(.7+k*.05),fy-s*30,s*2,s*22)}}
 else if(ty==='market'){for(let k=0;k<3;k++){const x=w*(.12+k*.3);g.fillStyle='#6b4a2c';g.fillRect(x,fy-s*2,w*.2,s*12);for(let j=0;j<5;j++){g.fillStyle=j%2?'#f0e6d0':['#c8443a','#3a6aa8','#d8a020'][k];g.fillRect(x+j*w*.04,fy-s*24,w*.04,s*8)}
   for(let j=0;j<4;j++){g.fillStyle=['#d8a020','#c0302a','#7aa04a','#e8dcc8'][j];g.beginPath();g.arc(x+w*.03+j*w*.045,fy-s*3,s*2.6,0,7);g.fill()}fig(g,x+w*.1,fy+s*22,s*1,{body:tun[k],skin:sk(k),fem:k===1,act:'wave',t:t+k})}
  fig(g,w*.5,fy+s*38,s*1.05,{body:tun[3],skin:sk(3),act:'walk',t})}
 else if(ty==='temple'||ty==='cathedral'){g.fillStyle='#2a3a6a';g.beginPath();g.arc(w*.5,h*.22,h*.14,Math.PI,0);g.fillRect(w*.5-h*.14,h*.22,h*.28,h*.22);g.fill();const sg=['#c0302a','#3a6ad8','#d8a020','#3aa060'];for(let k=0;k<8;k++){g.fillStyle=sg[k%4];g.globalAlpha=.75;g.fillRect(w*.5-h*.12+(k%4)*h*.06,h*.12+(k>>2)*h*.13,h*.055,h*.12)}g.globalAlpha=1;
  for(let k=0;k<6;k++){const x=w*(.2+k*.12);g.fillStyle='#e8dcc8';g.fillRect(x,fy-s*8,s*2,s*8);const f=Math.sin(t*6+k)*.5;g.fillStyle='#ffd860';g.beginPath();g.ellipse(x+s,fy-s*10,s*1.2,s*2.2+f,0,0,7);g.fill()}
  for(let k=0;k<3;k++)fig(g,w*(.3+k*.2),fy+s*30,s*1,{body:'#5a4a3a',skin:sk(k),hat:'#5a4a3a',t:t+k*2})}
 else if(ty==='stable'||ty==='farmstead'||ty==='corral'){for(let k=0;k<3;k++){const x=w*(.08+k*.3);g.fillStyle='#5a3b20';g.fillRect(x,fy-s*18,s*2,s*28);g.fillRect(x+w*.24,fy-s*18,s*2,s*28);g.fillRect(x,fy-s*2,w*.24,s*2)}
  if(ty==='farmstead'){for(let k=0;k<7;k++){g.fillStyle='#c8a870';g.beginPath();g.ellipse(w*(.15+k*.1),fy+s*8,s*6,s*8,0,0,7);g.fill()}fig(g,w*.5,fy+s*32,s*1.05,{body:tun[2],skin:sk(0),act:'walk',t})}
  else for(let k=0;k<3;k++){const x=w*(.2+k*.3),y=fy+s*12;g.save();g.translate(x,y);g.scale(s*2.2*(k%2?-1:1),s*2.2);g.fillStyle=['#6a4428','#d8d0c0','#2a2220'][k];g.beginPath();g.ellipse(0,-8,7,3.6,0,0,7);g.fill();g.beginPath();g.moveTo(5,-10);g.lineTo(10+Math.sin(t*2+k),-16);g.lineTo(12+Math.sin(t*2+k),-14);g.lineTo(8,-8);g.fill();g.fillRect(-6,-6,1.6,7);g.fillRect(-3,-6,1.6,7);g.fillRect(3,-6,1.6,7);g.fillRect(5.4,-6,1.6,7);g.restore()}}
 else if(ty==='dock'){g.fillStyle='#3a6a9a';g.fillRect(0,fy,w,h-fy);g.fillStyle='#6b4a2c';g.fillRect(0,fy-s*2,w*.35,s*6);g.save();g.translate(w*.62,fy+s*12+Math.sin(t*1.5)*s*1.5);g.fillStyle='#6d4b2c';g.beginPath();g.moveTo(-w*.18,0);g.lineTo(w*.18,0);g.lineTo(w*.14,s*10);g.lineTo(-w*.14,s*10);g.fill();g.fillStyle='#e8dcc8';g.fillRect(-s,-s*44,s*2,s*44);g.beginPath();g.moveTo(s,-s*42);g.lineTo(w*.12,-s*14);g.lineTo(s,-s*12);g.fill();g.restore();fig(g,w*.15,fy+s*2,s*1,{body:tun[1],skin:sk(0),act:'stir',t})}
 else{for(let k=0;k<6;k++){g.fillStyle='#8a6a42';g.fillRect(w*(.1+k*.13),fy-s*(10+k%2*10),w*.1,s*(14+k%2*10));g.strokeStyle='#4a3020';g.lineWidth=2;g.strokeRect(w*(.1+k*.13),fy-s*(10+k%2*10),w*.1,s*(14+k%2*10))}
  if(ty==='workshop'){g.fillStyle='#5a3b20';g.fillRect(w*.3,fy+s*6,w*.4,s*6);g.fillRect(w*.45,fy-s*26,s*4,s*34);g.fillStyle='#3a2716';g.beginPath();g.arc(w*.33,fy+s*14,s*6,0,7);g.arc(w*.67,fy+s*14,s*6,0,7);g.fill()}
  fig(g,w*.4,fy+s*32,s*1.05,{body:tun[0],skin:sk(0),act:ty==='workshop'?'hammer':'walk',hold:ty==='workshop'?'hammer':null,t});fig(g,w*.62,fy+s*30,s*1.05,{body:tun[4],skin:sk(1),t})}
 const vg=g.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,w,h)}

/* ---------- morale: routs and rallies ---------- */
const steady=(u)=>units.some(f=>f.o===u.o&&f!==u&&!f.gar&&(ud(f).hero||f.flagB)&&Math.abs(f.x-u.x)<6&&Math.abs(f.y-u.y)<6);
let routToastT=-99,rallyToastT=-99;
function routTick(){if(!S||peace())return;const rec=DEATHS.filter(d=>S.t-d.t<15);
 for(const u of units){if(u.gar||u.nav||!isMil(u))continue;const d=ud(u);if(d.hero||d.tag==='sie'||d.tag==='kng'||u.stance==='hold')continue;
  if(u.flee>S.t){if(u.routed&&steady(u)){u.flee=0;u.routed=0;u.task=null;u.path=null;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#f2cf6a'});if(u.o===0&&S.t-rallyToastT>15){rallyToastT=S.t;toast('Your troops rally to the banner!','good',{x:u.x,y:u.y})}}continue}
  if(S.t-(u.rallyT||-99)<20)continue;let fr=0,en=0;for(const e of units){if(e.gar||!isMil(e))continue;const dx=e.x-u.x,dy=e.y-u.y;if(dx>5||dx<-5||dy>5||dy<-5)continue;if(e.o===u.o)fr++;else if(isEnemy(u.o,e.o))en++}if(!en)continue;
  const lost=rec.filter(x=>x.o===u.o&&Math.abs(x.x-u.x)<6&&Math.abs(x.y-u.y)<6).length;const hpF=u.hp/uMaxHp(u);
  if((lost>=4&&lost>fr&&hpF<.8)||(en>=3*Math.max(1,fr)&&hpF<.6)){if(steady(u))continue;const home=blds.find(b=>b.o===u.o&&(b.type==='tc'||b.type==='castle'));if(!home)continue;
   u.flee=S.t+9;u.routed=1;u.task={k:'move',x:home.x+home.w/2,y:home.y+home.h+.6};u.path=null;if(u.o===0&&S.t-routToastT>20){routToastT=S.t;toast('Your troops are breaking and running! Select them and tap Rally, or bring a hero or banner.','bad',{x:u.x,y:u.y})}}}}
function rallyAct(){const us=sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0);const lead=us.some(u=>ud(u).hero||u.flagB);let n=0;
 for(const u of units){if(u.o!==0||!(u.flee>S.t))continue;const inSel=us.includes(u);const near=lead&&us.some(l=>(ud(l).hero||l.flagB)&&Math.hypot(l.x-u.x,l.y-u.y)<8);if(!inSel&&!near)continue;if(S.t-(u.rallyT||-99)<30&&!near)continue;u.flee=0;u.routed=0;u.rallyT=S.t;u.task=null;u.path=null;n++;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#f2cf6a'})}
 if(n){sfx('horn');toast(`${n} soldier${n>1?'s':''} rallied!`,'good')}else toast('No fleeing troops to rally (each can be rallied once every 30 s).','bad');panelDirty=true}
/* ---------- supply lines ---------- */
const SUPPLY_R=32;let supToastT=-99;
function supplied(u){if(S.mission&&S.mission.nosup)return true;const ok=b=>!isEnemy(u.o,b.o)&&(b.type==='tc'||b.type==='castle'||b.type==='outpost'||b.type==='tower'||b.type==='barracks'||b.type==='dock')&&b.built>=1;
 for(const b of blds)if(ok(b)&&Math.abs(b.x-u.x)<SUPPLY_R&&Math.abs(b.y-u.y)<SUPPLY_R&&Math.hypot(b.x+b.w/2-u.x,b.y+b.h/2-u.y)<SUPPLY_R)return true;
 for(const w of units)if(w.type==='wagon'&&!isEnemy(u.o,w.o)&&Math.abs(w.x-u.x)<12&&Math.abs(w.y-u.y)<12)return true;
 if(S.sites)for(const s of S.sites)if(s.kind==='village'&&s.o>=0&&!isEnemy(u.o,s.o)&&Math.hypot(s.x+2-u.x,s.y+2-u.y)<18)return true;return false}
function supplyTick(){if(!S||S.editor)return;let starving=0;for(const u of units){if(u.gar||u.nav||!isMil(u)){u.hungry=0;continue}const d=ud(u);if(d.tag==='sie'&&u.type!=='stower'){u.hungry=0;continue}
  if(supplied(u)){u.hungry=0;continue}u.hungry=(u.hungry||0)+1;if(u.hungry>=3){if(u.hp>uMaxHp(u)*.5)u.hp-=Math.max(1,uMaxHp(u)*.02);if(u.o===0)starving++}}
 if(starving>=3&&S.t-supToastT>60){supToastT=S.t;toast(`${starving} of your soldiers are far from supplies and growing weak. Build an outpost or tower nearby, or bring a Supply Wagon.`,'bad')}}
const hungryMul=u=>u.hungry>=3?.85:1;
function supplyFx(g,u,p){if(!(u.hungry>=3)||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))return;g.fillStyle='#e8c070';g.strokeStyle='#5a3a18';g.lineWidth=.8;g.beginPath();g.ellipse(p[0]+8,p[1]-40,3.2,2.2,0,0,7);g.fill();g.stroke();g.strokeStyle='#c03a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(p[0]+5,p[1]-43);g.lineTo(p[0]+11,p[1]-37);g.stroke()}
/* ---------- spies ---------- */
const camoOn=u=>(u.type==='sniper'?!u.mv:u.type==='submarine')&&!u.seen&&!(u.exposed>S.t);
const spyHidden=u=>u.type==='spy'&&!(u.exposed>S.t);
function doSpy(u,t,dt){const b=ents.get(t.id);if(!b||b.dead||!isEnemy(u.o,b.o)){u.task=null;return}if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<1.1){u.path=null;u.task=null;spyStrike(u,b);return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>8){u.task=null;return}u.rp=.6;pathToEnt(u,b)}step(u,dt)}
function spyStrike(u,b){if((u.spyCd||0)>S.t){if(u.o===0)toast(`Your spy must lie low for ${Math.ceil(u.spyCd-S.t)} more seconds.`,'bad');return}u.spyCd=S.t+60;u.exposed=S.t+15;const P0=P[u.o],V=P[b.o];
 if(b.type==='tc'||b.type==='market'||b.type==='castle'){const g=Math.min(200,Math.floor(V.res.gold*.15));V.res.gold-=g;P0.res.gold+=g;if(u.o===0)toast(`Your spy stole ${g} gold from the ${V.civN}!`,'good',{x:u.x,y:u.y});else if(b.o===0)toast(`A ${P0.civN} spy stole ${g} gold from your ${B[b.type].n.toLowerCase()}!`,'bad',{x:u.x,y:u.y});if(typeof chron==='function')chron(u.o===0?`Our spy stole ${g} gold from the ${V.civN}.`:b.o===0?`A spy of the ${P0.civN} stole ${g} gold from us.`:'')}
 else{b.burn=1;hit(b,bMaxHp(b)*.2,-1,0);const r=b.type==='farmstead'?'food':b.type==='storehouse'?'wood':null;if(r)V.res[r]=Math.max(0,V.res[r]-100);if(u.o===0)toast(`Sabotage! Your spy set the ${V.civN} ${B[b.type].n.toLowerCase()} ablaze.`,'good',{x:u.x,y:u.y});else if(b.o===0)toast(`Saboteurs set your ${B[b.type].n.toLowerCase()} on fire!`,'bad',{x:b.x+1,y:b.y+1});if(typeof chron==='function'&&(u.o===0||b.o===0))chron(u.o===0?`Our spy set fire to a ${V.civN} ${B[b.type].n.toLowerCase()}.`:`Saboteurs of the ${P0.civN} burned our ${B[b.type].n.toLowerCase()}.`)}
 sfx('crash',b.x,b.y)}
/* AI spies: occasionally send one */
function aiSpyTick(){if(!S||peace())return;for(const p of P){if(!p.ai||p.alive===false||p.phase<1)continue;const spies=units.filter(u=>u.o===p.i&&u.type==='spy');
 if(!spies.length&&p.res.gold>500&&Math.random()<.3){const m=blds.find(b=>b.o===p.i&&(b.type==='market'||b.type==='tc')&&b.built>=1&&!b.queue.length);if(m&&trainList(m).includes('spy')){const c=costOf(p,U.spy.cost,'u','spy');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);m.queue.push({u:'spy',p:0,n:1})}}}
 for(const s of spies){if(s.task||(s.spyCd||0)>S.t)continue;const ts=blds.filter(b=>isEnemy(p.i,b.o)&&['tc','market','farmstead','storehouse'].includes(b.type));if(!ts.length)continue;const b=ts[(Math.random()*ts.length)|0];s.task={k:'spy',id:b.id};s.path=null}}}

/* ---------- building upgrades ---------- */
const UPG={house:{n:'Manor',cost:{wood:100,stone:50},ph:1,tm:25,hp:.5,pop:5,d:'+5 population, +50% health'},
 sentry:{n:'Fortified Watchtower',cost:{stone:100},ph:1,tm:25,hp:.5,arr:1,rng:1,d:'+1 arrow, +1 range, +50% health'},
 tower:{n:'Fortified Tower',cost:{stone:150,gold:50},ph:2,tm:35,hp:.5,arr:2,rng:1,d:'+2 arrows, +1 range, +50% health'},
 tc:{n:'Keep',cost:{stone:200,gold:100},ph:2,tm:45,hp:.3,arr:2,d:'+2 arrows, +30% health'},
 storehouse:{n:'Guild Hall',cost:{wood:150,gold:50},ph:1,tm:30,guild:1,d:'Villagers working within 8 tiles gather 10% faster'},
 farmstead:{n:'Granary Guild',cost:{wood:150,gold:50},ph:1,tm:30,guild:1,d:'Villagers working within 8 tiles gather 10% faster'},
 barracks:{n:'Drill Yard',cost:{food:150,gold:100},ph:2,tm:35,train:1.25,d:'Trains units 25% faster'},range:{n:'Drill Yard',cost:{food:150,gold:100},ph:2,tm:35,train:1.25,d:'Trains units 25% faster'},stable:{n:'Drill Yard',cost:{food:150,gold:100},ph:2,tm:35,train:1.25,d:'Trains units 25% faster'},
 market:{n:'Grand Bazaar',cost:{wood:200,gold:100},ph:2,tm:40,trick:50,d:'+50 gold every minute'}};
const upgN=b=>b.lvl&&UPG[b.type]?UPG[b.type].n:B[b.type].n;
function bupgAct(b){const u=UPG[b.type],p=P[b.o];if(!u||b.lvl||b.upgT)return;if(p.phase<u.ph){toast(`Needs the ${PHASE[u.ph]} Phase.`,'bad');return}if(!afford(p,u.cost)){toast('Not enough resources.','bad');return}pay(p,u.cost);b.upgT=S.t+u.tm;panelDirty=true;lastSig='';if(b.o===0){toast(`Upgrading to ${u.n}...`);sfx('hammer',b.x,b.y)}}
function upgTick(){if(!S)return;for(const b of blds){if(b.upgT&&S.t>=b.upgT&&!b.dead){const f=b.hp/bMaxHp(b);b.upgT=0;b.lvl=1;b.hp=f*bMaxHp(b);calcPop(P[b.o]);if(b.o===0){sfx('built',b.x,b.y);panelDirty=true;lastSig='';if(typeof chron==='function'&&(b.type==='tc'||b.type==='tower'||b.type==='market'))chron(`Our ${B[b.type].n.toLowerCase()} was rebuilt as a ${UPG[b.type].n}.`)}}
  if(b.lvl&&UPG[b.type]&&UPG[b.type].trick&&S.tick%1200===0)P[b.o].res.gold+=UPG[b.type].trick}
 if(S.tick%1200===600)for(const p of P){if(!p.ai||p.alive===false||p.phase<1)continue;const cand=blds.filter(b=>b.o===p.i&&b.built>=1&&!b.lvl&&!b.upgT&&UPG[b.type]&&p.phase>=UPG[b.type].ph);if(!cand.length)continue;const b=cand[(Math.random()*cand.length)|0];const c=UPG[b.type].cost;if(R4.every(r=>(p.res[r]||0)>=(c[r]||0)*2.5)){pay(p,c);b.upgT=S.t+UPG[b.type].tm}}}
function guildNear(o,x,y){for(const b of blds)if(b.o===o&&b.lvl&&UPG[b.type]&&UPG[b.type].guild&&Math.abs(b.x+1-x)<9&&Math.abs(b.y+1-y)<9)return 1.1;return 1}
function upgFx(g,b){if(!b.lvl&&!b.upgT)return;const p=PJ(b.x+b.w,b.y+b.h,0);if(b.upgT){const f=1-(b.upgT-S.t)/UPG[b.type].tm;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(p[0]-22,p[1]-8,44,6);g.fillStyle='#f2cf6a';g.fillRect(p[0]-21,p[1]-7,42*clamp(f,0,1),4);return}
 footprint(g,b.x-.06,b.y-.06,b.w+.12,b.h+.12);g.strokeStyle='rgba(200,190,170,.85)';g.lineWidth=2.4;g.stroke();const q=PJ(b.x+b.w-.2,b.y+b.h-.2,0);g.strokeStyle='#3a2a18';g.lineWidth=1.4;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0],q[1]-28);g.stroke();g.fillStyle='#f2cf6a';g.beginPath();g.moveTo(q[0],q[1]-28);g.lineTo(q[0]+9,q[1]-25);g.lineTo(q[0],q[1]-22);g.fill()}
/* ---------- prisoners and ransom ---------- */
function tryCapture(e,by){if(S.mission&&S.mission.nosup)return false; /* fixed-army battles have no town to ransom from */
 if(e.k!=='u'||by==null||by<0||by===e.o||!P[by]||!isEnemy(by,e.o))return false;const d=ud(e);if(!(d.hero||(e.rank||0)>=3)||d.tag==='kng'||e.nav)return false;if(Math.random()>.6)return false;
 const p=P[by];p.prisoners=p.prisoners||[];p.prisoners.push({type:e.type,o:e.o,vn:e.vn||d.n,rank:e.rank||0,ve:e.ve,kills:e.kills||0,t:S.t});const nm=e.vn&&!d.hero?vetName(e):d.n;
 if(by===0){toast(`${nm} of the ${P[e.o].civN} has been taken prisoner! Ransom him from the 🤝 screen.`,'good',{x:e.x,y:e.y});if(typeof chron==='function')chron(`We captured ${nm} of the ${P[e.o].civN} in battle.`)}
 else if(e.o===0){toast(`${nm} has been captured by the ${p.civN}! You can pay his ransom from the 🤝 screen.`,'bad',{x:e.x,y:e.y});if(typeof chron==='function')chron(`${nm} was taken prisoner by the ${p.civN}.`)}return true}
const ransomOf=pr=>U[pr.type]&&U[pr.type].hero?300:200+pr.kills*5;
function freePrisoner(holder,k,gold){const pr=P[holder].prisoners[k];if(!pr)return;P[holder].prisoners.splice(k,1);const home=blds.find(b=>b.o===pr.o&&(b.type==='tc'||b.type==='castle'));if(!home||P[pr.o].alive===false)return;const q=freeAround(home);const u=mkUnit(pr.type,pr.o,q.x,q.y);u.vn=U[pr.type].hero?null:pr.vn;u.rank=pr.rank;u.xp=RANKXP[pr.rank]||0;u.ve=pr.ve;u.kills=pr.kills;u.hp=uMaxHp(u);calcPop(P[pr.o])}
function prisonSection(){const me=P[0];let h='';const mine=me.prisoners||[];
 if(mine.length)h+='<h3>Your prisoners</h3>'+mine.map((pr,k)=>{const foe=P[pr.o];const nm=U[pr.type].hero?U[pr.type].n:RANKS[pr.rank]+' '+pr.vn;return `<div class="ach got"><b>⛓ ${nm}</b><span>of the ${foe.civN} · ransom ${ransomOf(pr)} gold</span><div class="row"><button class="seg1 on" data-ransom="${k}">Demand ransom</button><button class="seg1" data-release="${k}">Release for a truce</button></div></div>`}).join('');
 const held=[];for(const p of P)if(p.i&&p.prisoners)p.prisoners.forEach((pr,k)=>{if(pr.o===0)held.push([p,pr,k])});
 if(held.length)h+='<h3>Held by rivals</h3>'+held.map(([p,pr,k])=>{const nm=U[pr.type].hero?U[pr.type].n:RANKS[pr.rank]+' '+pr.vn;return `<div class="ach"><b>⛓ ${nm}</b><span>held by the ${p.civN}</span><div class="row"><button class="seg1 on" data-payr="${p.i}:${k}">Pay ${ransomOf(pr)} gold</button></div></div>`}).join('');return h}
function bindPrison(){const L=$('#allyList');L.querySelectorAll('[data-ransom]').forEach(b=>b.onclick=()=>{const k=+b.dataset.ransom,pr=P[0].prisoners[k],foe=P[pr.o],g=ransomOf(pr);if(foe.alive===false){toast('That kingdom has fallen; no one will pay.','bad');return}
  if(foe.res.gold>=g){foe.res.gold-=g;P[0].res.gold+=g;toast(`The ${foe.civN} paid ${g} gold for their man.`,'good');if(typeof chron==='function')chron(`The ${foe.civN} paid us ${g} gold in ransom.`);freePrisoner(0,k)}else toast(`The ${foe.civN} cannot pay ${g} gold right now.`,'bad');showAllies()});
 L.querySelectorAll('[data-release]').forEach(b=>b.onclick=()=>{const k=+b.dataset.release,pr=P[0].prisoners[k];setTruce(0,pr.o,180);toast(`You release your prisoner. The ${P[pr.o].civN} agree to a 3-minute truce.`,'good');freePrisoner(0,k);showAllies()});
 L.querySelectorAll('[data-payr]').forEach(b=>{b.onclick=()=>{const [i,k]=b.dataset.payr.split(':').map(Number);const pr=P[i].prisoners[k],g=ransomOf(pr);if(P[0].res.gold<g){toast('Not enough gold.','bad');return}P[0].res.gold-=g;P[i].res.gold+=g;freePrisoner(i,k);toast('Your champion returns home!','good');showAllies()}})}
function prisonAITick(){if(!S||S.spectate)return;for(const p of P){if(!p.ai||!p.prisoners)continue;
  for(let k=p.prisoners.length-1;k>=0;k--){const pr=p.prisoners[k];if(pr.o===0||S.t-pr.t<120)continue;const owner=P[pr.o];if(owner&&owner.ai&&owner.res.gold>ransomOf(pr)+300){owner.res.gold-=ransomOf(pr);p.res.gold+=ransomOf(pr);freePrisoner(p.i,k)}}
  for(const q of P){if(q.i===p.i||!q.ai)continue}}
 const mine=P[0].prisoners||[];for(let k=0;k<mine.length;k++){const pr=mine[k];if(S.t-pr.t<90||pr.asked||!P[pr.o].ai||P[pr.o].alive===false)continue;const foe=P[pr.o],g=Math.round(ransomOf(pr)*1.2);if(foe.res.gold<g)continue;pr.asked=1;
  if($('#dipScr').hidden)dipAsk(foe,`“Return ${U[pr.type].hero?U[pr.type].n:pr.vn} to us and we will pay you ${g} gold.”`,()=>{const i=(P[0].prisoners||[]).indexOf(pr);if(i<0)return;if(foe.res.gold<g){toast(`The ${foe.civN} can no longer pay the ransom.`,'bad');return}foe.res.gold-=g;P[0].res.gold+=g;freePrisoner(0,i);toast(`+${g} gold ransom.`,'good')},()=>toast('You keep your prisoner.'),`Accept ${g} gold`,'Keep him');break}}
/* ---------- cathedrals, faith and miracles ---------- */
UPG.temple={n:'Cathedral',cost:{stone:300,gold:200},ph:2,tm:50,hp:.5,cath:1,d:'Relics give double gold and twice the faith. Unlocks Holy Day.'};
const isCath=b=>b&&b.type==='temple'&&b.lvl;
const MIR={bless:{n:'Blessing',f:100,d:'All your soldiers fight 15% harder for 40 seconds'},heal:{n:'Healing Light',f:80,d:'Fully heals your units near this monastery'},pilgrim:{n:'Pilgrims',f:60,d:'Pilgrims arrive with 120 gold'},holy:{n:'Holy Day',f:120,cath:1,d:'Calms all unrest and repairs every building by a quarter'}};
const blessOn=o=>S&&S.bless&&S.bless[o]>S.t;
function faithTick(){if(!S)return;for(const p of P){if(p.alive===false)continue;let f=0;for(const r of S.relics||[]){const b=r.t&&ents.get(r.t);if(b&&b.o===p.i)f+=isCath(b)?.3:.15}
  for(const b of blds)if(b.o===p.i&&b.type==='temple'&&b.built>=1)f+=isCath(b)?.1:.05;for(const u of units)if(u.o===p.i&&u.type==='monk')f+=.03;p.faith=Math.min(300,(p.faith||0)+f)}
 if(S.tick%400===120)for(const p of P){if(!p.ai||p.alive===false)continue;const tp=blds.find(b=>b.o===p.i&&b.type==='temple'&&b.built>=1);if(!tp)continue;
  if((p.faith||0)>=150&&armyOf(p.i)>=8&&!blessOn(p.i))miracle(p.i,'bless',tp);else if((p.faith||0)>=200)miracle(p.i,isCath(tp)?'holy':'pilgrim',tp)}}
function miracle(o,k,b){const m=MIR[k],p=P[o];if(!m||!b)return;if(m.cath&&!isCath(b)){if(o===0)toast('Only a Cathedral can call a Holy Day.','bad');return}if((p.faith||0)<m.f){if(o===0)toast(`Needs ${m.f} faith. Relics and monks build faith over time.`,'bad');return}
 p.faith-=m.f;const cx=b.x+b.w/2,cy=b.y+b.h/2;fx.push({k:'ring',x:cx,y:cy,t:0,life:1.2,c:'#ffe58a'});
 if(k==='bless'){S.bless=S.bless||{};S.bless[o]=S.t+40;for(const u of units)if(u.o===o&&isMil(u))fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#ffe58a'})}
 else if(k==='heal'){for(const u of units)if(u.o===o&&!u.gar&&Math.hypot(u.x-cx,u.y-cy)<14&&u.hp<uMaxHp(u)){u.hp=uMaxHp(u);fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#9fe8a0'})}}
 else if(k==='pilgrim'){p.res.gold+=120}
 else if(k==='holy'){p.unrest=0;for(const q of blds)if(q.o===o&&q.built>=1)q.hp=Math.min(bMaxHp(q),q.hp+bMaxHp(q)*.25)}
 if(o===0){sfx('fanfare');toast(`${m.n}! ${m.d}.`,'good',{x:cx,y:cy});panelDirty=true;lastSig='';if(k==='holy'&&typeof chron==='function')chron('A Holy Day was proclaimed at our cathedral, and the whole realm rejoiced.')}
 else if(isEnemy(0,o)&&vis[(cy|0)*W+(cx|0)])toast(`The ${p.civN} call down a ${m.n.toLowerCase()}!`,'bad')}
function mirButtons(b,p){let h='',s='';for(const k in MIR){const m=MIR[k];if(m.cath&&!isCath(b))continue;const ok=(p.faith||0)>=m.f;s+=ok?1:0;h+=btn('mir:'+k,k==='heal'||k==='holy'?'b_temple':'u_monk',m.n,null,ok,'',`✝ ${m.f} (${Math.floor(p.faith||0)})`)}return [h,s]}
function blessFx(g,u,p){if(!blessOn(u.o)||!isMil(u)||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))return;g.globalAlpha=.5+.3*Math.sin(S.t*4+u.id);g.strokeStyle='#ffe58a';g.lineWidth=1.4;g.beginPath();g.ellipse(p[0],p[1]-44,6,2,0,0,7);g.stroke();g.globalAlpha=1}

/* ---------- unrest and rebellions ---------- */
function unrestTick(){if(!S||S.sandbox||S.editor||S.tut||S.mission||S.spectate)return;for(const p of P){if(p.alive===false)continue;const o=p.i;let d=-.35;const vil=units.filter(u=>u.o===o&&ud(u).tag==='vil').length;
  if(vil>8&&p.res.food<40)d+=1.5;if(S.plague&&S.plague[o]&&S.plague[o].until>S.t)d+=1;if(S.drought&&S.drought[o]>S.t)d+=.6;if(p.pop>=p.popCap&&p.popCap<200)d+=.4;
  const lost=p.st.lost-(p._lostSeen||0);p._lostSeen=p.st.lost;d+=Math.min(3,lost*.35);
  const homes=blds.filter(b=>b.o===o&&(b.type==='tc'||b.type==='castle')&&b.built>=1);let far=0;for(const b of blds){if(b.o!==o||B[b.type].wall||B[b.type].flat)continue;if(!homes.some(h=>Math.hypot(h.x-b.x,h.y-b.y)<28))far++}d+=Math.min(1.5,far*.1);
  let calm=0;for(const b of blds)if(b.o===o&&b.built>=1){if(b.type==='temple')calm+=isCath(b)?1.6:.8;else if(b.type==='market')calm+=.3}d-=Math.min(2.4,calm);
  if(S.fest&&S.fest[o]>S.t)d-=2;if(blessOn(o))d-=1;if(p.reb)d=Math.min(d,0);
  p.unrest=clamp((p.unrest||0)+d,0,100);
  if(o===0&&!p.reb){if(p.unrest>=60&&!p._uw){p._uw=1;if(typeof advise==='function')advise('steward','Sire, the people grow restless. Feed them, build a monastery, or hold a festival before they rise against us.',1);toast('Your people are growing restless (unrest '+Math.round(p.unrest)+'). Check the 🤝 screen.','bad')}if(p.unrest<45)p._uw=0}
  if(p.unrest>=100&&!p.reb&&!peace()&&S.t>300)rebellion(o)}
 rebelTick()}
function rebellion(o){const p=P[o];const homes=blds.filter(b=>b.o===o&&(b.type==='tc'||b.type==='castle'));if(!homes.length)return;let tgt=null,bd=-1;
 for(const b of blds){if(b.o!==o||b.built<1||B[b.type].wall||B[b.type].flat||b.type==='tc'||b.type==='castle')continue;const d=Math.min(...homes.map(h=>Math.hypot(h.x-b.x,h.y-b.y)));if(d>bd){bd=d;tgt=b}}
 if(!tgt)return;const n=Math.min(12,3+p.phase*2+Math.floor(S.t/900));const cx=tgt.x+tgt.w/2,cy=tgt.y+tgt.h/2;const q=freeAround(tgt);const ids=[];
 for(let k=0;k<n;k++){const a=mkAnimal('bandit',q.x+Math.random()*1.6-.8,q.y+Math.random()*1.6-.8);if(a){a.reb=o;a.hx=cx;a.hy=cy;a.hp=75;ids.push(a.id)}}
 p.reb={b:tgt.id,ids,t:S.t,n:ids.length};p.unrest=55;tgt.revolt=1;
 if(o===0){sfx('horn');toast(`Rebellion! ${(typeof viewPhase==='function'&&viewPhase()>=6)?'Strikers':'Peasants'} have seized your ${B[tgt.type].n.toLowerCase()} ${where(cx,cy)}.`,'bad',{x:cx,y:cy});if(typeof chron==='function')chron(`The people rose in rebellion and seized our ${B[tgt.type].n.toLowerCase()} ${where(cx,cy)}.`);
  const g=150+p.phase*50;if($('#dipScr').hidden&&!S.hot)dipAsk({i:0,civN:'The rebel leaders'},`“Lower our taxes and pay us ${g} gold, and we will lay down our arms. Refuse, and we fight!”`,()=>{if(p.res.gold<g){toast('Not enough gold! The rebels fight on.','bad');return}p.res.gold-=g;endRebellion(o,true)},()=>toast('Send soldiers to crush the rebels.','bad'),`Pay ${g} gold`,'Crush them')}
 else if(p.ai&&p.res.gold>400){p.res.gold-=200;endRebellion(o,true)}else if(p.ai){const ar=units.filter(u=>u.o===o&&isMil(u)&&canFight(u)&&!u.gar).slice(0,10);for(const u of ar){u.task={k:'move',x:cx,y:cy};u.path=null}}}
function endRebellion(o,paid){const p=P[o],r=p.reb;if(!r)return;for(const id of r.ids){const a=ents.get(id);if(a&&!a.carc){a.dead=true;ents.delete(id);const i=animals.indexOf(a);if(i>=0)animals.splice(i,1)}}const b=ents.get(r.b);if(b)b.revolt=0;p.reb=null;
 if(paid){p.unrest=10;if(o===0){toast('The rebels go home. Peace returns to the realm.','good');if(typeof chron==='function')chron('We paid the rebels and lowered taxes, and they went home in peace.')}}
 else{p.unrest=Math.max(0,p.unrest-25);if(o===0){toast('The rebellion has been crushed!','good');sfx('fanfare');if(typeof chron==='function')chron('Our soldiers crushed the rebellion.')}}}
function rebelTick(){for(const p of P){const r=p.reb;if(!r)continue;const b=ents.get(r.b);const alive=r.ids.filter(id=>{const a=ents.get(id);return a&&!a.carc&&!a.dead});
  if(!alive.length){endRebellion(p.i,false);continue}if(!b||b.dead){r.b=-1}
  for(const id of alive){const a=ents.get(id);if(b&&!b.dead&&!a.tgt&&rectDist(a.x,a.y,b.x,b.y,b.w,b.h)<1.6&&S.tick%40<20)hit(b,4,-1,0)}}}
function revoltFx(g,b){if(!b.revolt)return;const q=PJ(b.x+.3,b.y+.3,0);g.strokeStyle='#2a1a0c';g.lineWidth=1.4;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0],q[1]-30);g.stroke();g.fillStyle='#1a1a1a';g.beginPath();g.moveTo(q[0],q[1]-30);g.lineTo(q[0]-10,q[1]-27);g.lineTo(q[0],q[1]-23);g.fill()}
const moodOf=u=>u<25?['Content','#7fe06a']:u<50?['Uneasy','#e8d070']:u<75?['Restless','#f0a050']:['On the brink of revolt','#f06050'];

/* ---------- royal marriages ---------- */
function canWed(p){return p&&p.ai&&p.alive!==false&&isEnemy(0,p.i)&&!p.wed&&rivalsOf0().length>1&&!S.hot&&!S.conq}
function wed(p,fromThem){p.wed=1;P[0].wed=(P[0].wed||0)+1;joinTeam(p.i);P[0].unrest=Math.max(0,(P[0].unrest||0)-30);p.res.food+=200;
 const tc=blds.find(b=>b.o===0&&(b.type==='castle'||b.type==='tc'));if(tc){const cx=tc.x+tc.w/2,cy=tc.y+tc.h/2;for(let k=0;k<14;k++)fx.push({k:'ring',x:cx+Math.random()*4-2,y:cy+Math.random()*4-2,t:-k*.12,life:1,c:['#ffe58a','#f0a0c0','#ffffff',PCOL[p.i]][k%4]})}
 sfx('win');toast(`${(typeof viewPhase==='function'&&viewPhase()>=6)?'A treaty is signed!':'A royal wedding!'} The ${p.civN} are now your allies${(typeof viewPhase==='function'&&viewPhase()>=6)?'':' by marriage'}.`,'good');if(typeof chron==='function')chron(`A royal wedding joined our house with the ${p.civN}. ${fromThem?'They':'We'} asked for the match, and the whole realm feasted.`)}
function marriageSection(){const me=P[0];const [mood,col]=moodOf(me.unrest||0);let h=`<h3>Your realm</h3><div class="ach got"><b>People: <span style="color:${col}">${mood}</span></b><span>Unrest ${Math.round(me.unrest||0)}/100 · Faith ✝ ${Math.floor(me.faith||0)}${me.reb?' · <b style="color:#f06050">Rebellion in progress!</b>':''}</span><span>Hunger, plague, heavy losses and far-flung towns raise unrest. Monasteries, markets, festivals and blessings calm it.</span></div>`;
 const rv=rivalsOf0().filter(canWed);if(rv.length&&!S.mission&&!S.tut&&!S.spectate)h+='<h3>Royal marriages</h3>'+rv.map(p=>`<div class="ach"><b><i class="sw" style="background:${PCOL[p.i]}"></i>Marry into the ${p.civN}</b><span>Dowry 300 gold. A wedding makes them a lasting ally.</span><div class="row"><button class="seg1 on" data-wed="${p.i}">Propose marriage</button></div></div>`).join('');return h}
function bindMarriage(){$('#allyList').querySelectorAll('[data-wed]').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.wed],me=P[0];if(!canWed(p)){showAllies();return}if(me.res.gold<300){toast('A dowry of 300 gold is needed.','bad');return}
  if(S.t<(p.ai.wedT||0)){toast(`The ${p.civN} court will not hear another proposal so soon.`,'bad');return}p.ai.wedT=S.t+240;
  const ok=armyOf(p.i)<=Math.max(6,armyOf(0))*1.4&&!(p.ai.pers==='rusher'&&Math.random()<.5);
  if(ok){me.res.gold-=300;p.res.gold+=300;wed(p,false);$('#allyScr').hidden=true;paused=false}else{toast(`The ${p.civN} refuse. They think you too weak to be worth the match.`,'bad');showAllies()}})}
function marriageTick(){if(!S||S.mission||S.tut||S.spectate||S.hot||S.conq||S.t<480||!P[0]||P[0].alive===false||peace())return;if(!$('#dipScr').hidden)return;
 const rv=rivalsOf0().filter(canWed);for(const p of rv){if(S.t<(p.ai.wedOfferT||0))continue;p.ai.wedOfferT=S.t+600+Math.random()*300;
  if(armyOf(0)>armyOf(p.i)*1.2&&Math.random()<.4){dipAsk(p,`${(typeof viewPhase==='function'&&viewPhase()>=6)?'“Our government proposes a treaty of alliance. Sign it, and we will stand with you.”':'“Our prince seeks a bride from your noble house. Join our families, and our swords will be yours.”'}`,()=>wed(p,true),()=>toast(`You turn down the ${p.civN} match.`),'Accept the marriage','Decline');return}}}
/* ---------- custom soldier designer ---------- */
const CS_BASE={foot:{u:'militia',b:'barracks',n:'Swordsman'},spear:{u:'spear',b:'barracks',n:'Spearman'},archer:{u:'archer',b:'range',n:'Archer'},rider:{u:'knight',b:'stable',n:'Rider'}};
const CS_HATS=[['none','Bare head'],['cap','Cap'],['cap2','Feather cap'],['cap3','Helmet'],['kettle','Kettle hat'],['fur','Fur hat'],['kabuto','Kabuto'],['turban','Turban'],['hood','Hood']];
const CS_WPN={foot:[['sword','Sword'],['axe2','Axe'],['bigsword','Great sword'],['katana','Katana'],['javelin','Javelins']],spear:[['spear','Spear']],archer:[['bow','Bow'],['longbow','Longbow'],['xbow','Crossbow']],rider:[['sword','Sword'],['javelin','Javelins'],['lance','Lance']]};
const CS_COLS=[null,'#8a2a22','#2f5a3a','#3a4f8a','#c08a2a','#5a3a6a','#2a2a30','#f0e6d0'];
const CS_STATS=[['atk','Attack'],['arm','Armor'],['hp','Health'],['spd','Speed']],CS_PTS=6;
let CSD=[];try{CSD=JSON.parse(localStorage.getItem('boc-cust')||'[]')||[]}catch(e){CSD=[]}
const csSave=()=>{try{localStorage.setItem('boc-cust',JSON.stringify(CSD))}catch(e){}};
const csNew=()=>({name:'Royal Guard',base:'foot',hat:'cap3',wpn:'sword',shield:true,armored:true,cape:false,paint:false,tunic:null,pts:{atk:2,arm:2,hp:2,spd:0}});
function csLook(d){const hat=d.hat==='none'?null:d.hat;if(d.base==='rider')return {rider:d.armored?'knight':'scout',kn:d.armored?1:0,barding:d.armored&&d.cape?1:0,ov:{hat,wpn:d.wpn==='lance'?undefined:d.wpn,shield:d.shield,cape:d.cape?1:0,tunic:d.tunic}};
 if(d.base==='archer')return {k:d.wpn==='xbow'?'xbow':'archer',ov:{hat,armored:d.armored,longbow:d.wpn==='longbow'?1:0,cape:d.cape?1:0,tunic:d.tunic,paint:d.paint?1:0}};
 if(d.base==='spear')return {k:'spear',ov:{hat,armored:d.armored,cape:d.cape?1:0,tunic:d.tunic,paint:d.paint?1:0}};
 return {k:d.wpn==='bigsword'?'champ':'militia',ov:{hat,armored:d.armored,wpn:d.wpn,shield:d.wpn==='bigsword'?false:d.shield,cape:d.cape?1:0,tunic:d.tunic,paint:d.paint?1:0}}}
// a designed soldier wears the painting of the regular unit closest to its design
function csArt(d){const a=(d.pts&&d.pts.arm)||0,sp=(d.pts&&d.pts.spd)||0;if(d.base==='spear')return a>=3?'halberd':a>=1?'pikeman':'spear';if(d.base==='archer')return a>=2?'elitearcher':'archer';
 if(d.base==='rider')return sp>=2&&a<2?(sp>=3?'scout':'lightcav'):a>=3?'paladin':a>=1?'cavalier':'knight';return a>=3?'champ':a>=2?'longsword':a>=1?'manatarms':'militia'}
function csApply(){for(const k of [0,1,2]){const id='cs'+k;for(const bt in CS_BASE){const tr=B[CS_BASE[bt].b].train;const i=tr.indexOf(id);if(i>=0)tr.splice(i,1)}
  const d=CSD[k];if(!d){continue}const base=U[CS_BASE[d.base].u],p=d.pts;const cost={};for(const r in base.cost)cost[r]=Math.round(base.cost[r]*1.25/5)*5;
  U[id]=Object.assign({},base,{n:(d.name||'Custom soldier').slice(0,20),look:id,ph:Math.max(1,base.ph),atk:Math.round(base.atk*(1+.12*p.atk)*10)/10,arm:[base.arm[0]+p.arm,base.arm[1]+p.arm],hp:Math.round(base.hp*(1+.15*p.hp)),spd:Math.round(base.spd*(1+.07*p.spd)*100)/100,cost,custom:1,uu:0,art:csArt(d),d:`Your own design, based on the ${CS_BASE[d.base].n.toLowerCase()}.`});
  LOOK[id]=csLook(d);B[CS_BASE[d.base].b].train.push(id);if(typeof uC!=='undefined')for(const key of [...uC.keys()])if(key.startsWith(id))uC.delete(key);
  ICON['u_'+id]=iconCanvas(g=>{const cav=d.base==='rider';g.save();g.translate(32,cav?54:56);const s=cav?1.75:2.3;g.scale(s,s);drawUnit(g,id,0,1,0,'idle',null,true);g.restore()},['#6a4b2e','#2a1b10'])}}
let csK=0,csCur=null;
function showDesigner(){csK=0;csCur=JSON.parse(JSON.stringify(CSD[0]||csNew()));csRender();$('#csScr').hidden=false}
function csRender(){const d=csCur,used=Object.values(d.pts).reduce((a,b)=>a+b,0);const seg=(key,list,cur)=>`<div class="seg wrap" data-cs="${key}">${list.map(([v,n])=>`<button data-v="${v}" class="${String(cur)===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 const tog=(key,n)=>`<button class="seg1 ${d[key]?'on':''}" data-cst="${key}">${n}: ${d[key]?'Yes':'No'}</button>`;
 $('#csBody').innerHTML=`<div class="seg" id="csSlot">${[0,1,2].map(k=>`<button data-v="${k}" class="${k===csK?'on':''}">${CSD[k]?CSD[k].name.slice(0,10):'Empty slot'}</button>`).join('')}</div>
 <div class="csrow"><canvas id="csCv" width="300" height="300"></canvas><div class="cscol"><input id="csName" maxlength="20" value="${(d.name||'').replace(/"/g,'')}" placeholder="Soldier name">
 <h3>Kind</h3>${seg('base',Object.entries(CS_BASE).map(([k,v])=>[k,v.n]),d.base)}
 <h3>Points ${CS_PTS-used} left</h3>${CS_STATS.map(([k,n])=>`<div class="csst"><span>${n}</span><button class="seg1" data-csm="${k}">−</button><b>${'●'.repeat(d.pts[k])}${'○'.repeat(Math.max(0,4-d.pts[k]))}</b><button class="seg1" data-csp="${k}">+</button></div>`).join('')}</div></div>
 <h3>Weapon</h3>${seg('wpn',CS_WPN[d.base],d.wpn)}<h3>Helmet</h3>${seg('hat',CS_HATS,d.hat)}
 <h3>Tunic</h3><div class="row wrap">${CS_COLS.map((c,i)=>`<button class="seg1 sw2 ${String(d.tunic)===String(c)?'on':''}" data-csc="${i}" style="background:${c||PCOL[0]}">${c?'':'Team'}</button>`).join('')}</div>
 <div class="row wrap">${tog('armored','Armor')}${d.base!=='spear'&&d.base!=='archer'?tog('shield','Shield'):''}${tog('cape','Cape')}${d.base!=='rider'?tog('paint','War paint'):''}</div>
 <p class="sub">Trains at the ${B[CS_BASE[d.base].b].n} from the Feudal Phase, for a quarter more than a regular ${CS_BASE[d.base].n.toLowerCase()}.</p>`;
 const L=$('#csBody');L.querySelectorAll('[data-cs]').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.onclick=()=>{csRead();const k=sg.dataset.cs;d[k]=b.dataset.v;if(k==='base'){d.wpn=CS_WPN[d.base][0][0]}csRender()}));
 L.querySelectorAll('[data-cst]').forEach(b=>b.onclick=()=>{csRead();d[b.dataset.cst]=!d[b.dataset.cst];csRender()});L.querySelectorAll('[data-csc]').forEach(b=>b.onclick=()=>{csRead();d.tunic=CS_COLS[+b.dataset.csc];csRender()});
 L.querySelectorAll('[data-csp]').forEach(b=>b.onclick=()=>{csRead();const k=b.dataset.csp;if(used<CS_PTS&&d.pts[k]<4)d.pts[k]++;csRender()});L.querySelectorAll('[data-csm]').forEach(b=>b.onclick=()=>{csRead();const k=b.dataset.csm;if(d.pts[k]>0)d.pts[k]--;csRender()});
 $('#csSlot').querySelectorAll('button').forEach(b=>b.onclick=()=>{csK=+b.dataset.v;csCur=JSON.parse(JSON.stringify(CSD[csK]||csNew()));csRender()});csDraw()}
function csRead(){const n=$('#csName');if(n)csCur.name=n.value.trim()||'Custom soldier'}
function csDraw(){const c=$('#csCv');if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,300,300);const gr=g.createRadialGradient(150,130,20,150,150,170);gr.addColorStop(0,'#7a6a4a');gr.addColorStop(1,'#2a1b10');g.fillStyle=gr;g.fillRect(0,0,300,300);
 {const civ=SETUP&&SETUP.civ||'english',t=csArt(csCur),reg=PEOPLE[civ]||'west',fb=REGFB[reg];const sp=typeof artSprite==='function'&&artOn()?artSprite(['u_'+t+'_'+civ,'u_'+t+'_'+reg,fb?'u_'+t+'_'+fb:null,'u_'+t].filter(Boolean),0):null;
  if(sp){const H=(csCur.base==='rider'?250:262)/(sp.bf||1)*.92,w=sp.width*H/sp.height;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(150,282,w*.3,10,0,0,7);g.fill();g.drawImage(sp,150-w/2,282-H*.97,w,H);return}else if(typeof artOn==='function'&&artOn()&&!csDraw._w){csDraw._w=1;setTimeout(()=>{csDraw._w=0;if(!$('#csScr').hidden)csDraw()},500)}}
 LOOK.csPrev=csLook(csCur);U.csPrev=Object.assign({},U[CS_BASE[csCur.base].u],{look:'csPrev'});g.save();g.translate(150,csCur.base==='rider'?250:262);const s=csCur.base==='rider'?5.2:7;g.scale(s,s);drawUnit(g,'csPrev',0,1,0,'idle',{vr:0},false);g.restore();delete U.csPrev}
$('#csBtn').onclick=showDesigner;$('#csClose').onclick=()=>{$('#csScr').hidden=true};
$('#csSaveB').onclick=()=>{csRead();CSD[csK]=JSON.parse(JSON.stringify(csCur));csSave();csApply();toast(`${csCur.name} saved. Train them at the ${B[CS_BASE[csCur.base].b].n}.`,'good');csRender()};
$('#csDel').onclick=()=>{if(!CSD[csK])return;CSD[csK]=null;while(CSD.length&&!CSD[CSD.length-1])CSD.pop();csSave();csApply();csCur=csNew();csRender()};
csApply();

/* ---------- sandbox (kid-friendly) ---------- */
function startSandbox(){$('#title').hidden=true;$('#end').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(Object.assign({},SETUP,{rivals:1,diff:0,peace:9999,res:'high',vmode:'conquest'}),false);S.sandbox=true;$('#loading').hidden=true;beginPlay();
 toast('Sandbox: nobody will attack you, resources never run out, and buildings go up fast. Build anything you like!','good')},30)}
function sandboxTick(){if(!S||!S.sandbox)return;const r=P[0].res;for(const k of R4)if(r[k]<5000)r[k]=5000;for(const k of STRAT)if((r[k]||0)<200)r[k]=200}
$('#sandBtn').onclick=startSandbox;
/* ---------- quick battle: everyone starts in the chosen age with a town and an army already standing ---------- */
function quickTown(p){const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)return;const cx=tc.x+2,cy=tc.y+2;
 const made=[];const put=t=>{for(const [ph,from,to] of ERA_BLD)if(t===from&&p.phase>=ph)t=to;if(!B[t]||B[t].ph>p.phase)return null;const d=B[t];if(d.water)return null;const free=(x,y)=>{for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)return false;const i=yy*W+xx;if(block[i]||occ[i]||ter[i]!==0||resT[i])return false}return true};for(let r=5;r<=24;r++){const c=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(Math.max(Math.abs(x-cx),Math.abs(y-cy))===r&&free(x,y))c.push([x,y]);if(c.length){const q=c[(c.length*.37*(made.length+1))%c.length|0];return mkBld(t,p.i,q[0],q[1],true)}}return null};
 for(const t of ['house','house','house','house','house','house','house','house','farmstead','storehouse','barracks','range','stable','smith','market','workshop','castle','factory','refinery','airfield','tower','tower'])made.push(put(t));
 const out=(b,t)=>{const q=freeAround(b);if(q)mkUnit(t,p.i,q.x,q.y)};for(let i=0;i<10;i++)out(tc,'villager');
 const N={barracks:8,range:6,stable:4,workshop:2,factory:3,airfield:2};for(const b of made){if(!b||!N[b.type])continue;const tl=trainList(b).filter(t=>U[t]&&!U[t].hero&&t!=='spy'&&t!=='villager'&&t!=='transport'&&U[t].tag!=='vil'&&U[t].ph<=p.phase&&!eraOut(p,t)).sort((a,c)=>U[a].ph-U[c].ph);if(!tl.length)continue;for(let i=0;i<N[b.type];i++)out(b,tl[i%2===0?tl.length-1:Math.max(0,tl.length-2)])}
 for(const r of R4)p.res[r]+=800;if(p.phase>=7)p.res.oil=(p.res.oil||0)+150;calcPop(p)}
function startQuick(){$('#title').hidden=true;$('#end').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(Object.assign({},SETUP,{quick:1,peace:0}),false);$('#loading').hidden=true;beginPlay();toast('Quick battle: your town and army are ready. '+PHASE[P[0].phase]+' Phase.','good')},30)}
{const qb=$('#quickBtn');if(qb)qb.onclick=startQuick}

/* ---------- tournaments ---------- */
let TN=null;
const tournOk=()=>S&&P[0]&&P[0].phase>=1&&P[0].phase<6&&!S.mission&&!S.tut&&!S.hot&&S.t>=(S.tournT||0);
function tournAct(){const p=P[0],c={food:150,gold:100};if(!tournOk()){toast(P[0].phase<1?'Tournaments need the Town Phase.':'The lists are being repaired. Try again later.','bad');return}if(!afford(p,c)){toast('A tournament costs 150 food and 100 gold.','bad');return}pay(p,c);showTourn()}
function tournTick(){if(!S||!S.fest||!(S.fest[0]>S.t)||S._festSeen===S.fest[0])return;S._festSeen=S.fest[0];if(!tournOk()||!$('#dipScr').hidden||S.spectate)return;
 setTimeout(()=>{if(!$('#dipScr').hidden)return;dipAsk({i:0,civN:'The Master of the Games'},'“The people are feasting! Shall we hold a tournament? The festival pays for it.”',()=>showTourn(),()=>{},'Hold a tournament','Not now')},800)}
function showTourn(){S.tournT=S.t+240;paused=true;TN={g:null,step:0,res:[],t:0,phase:'pick',foe:P.find(p=>p.i&&p.alive!==false)||P[0]};$('#tourPick').hidden=false;$('#tourDone').hidden=true;$('#tourInfo').textContent='Choose your contest.';$('#tourScr').hidden=false;tournSize();requestAnimationFrame(tournLoop)}
function tournSize(){const c=$('#tourCv'),w=Math.min(640,innerWidth*.9),h=Math.min(300,innerHeight*.52);c.style.width=w+'px';c.style.height=h+'px';c.width=w*2;c.height=h*2}
function tournStart(g){TN.g=g;TN.step=0;TN.res=[];TN.phase='play';TN.t=0;TN.tap=null;TN.wind=(Math.random()-.5)*.6;$('#tourPick').hidden=true;$('#tourInfo').textContent=g==='joust'?'Tap when the marker is in the gold zone as you charge!':'Tap to loose your arrow when the sight is over the gold!';sfx('horn')}
$('#tourJ').onclick=()=>tournStart('joust');$('#tourA').onclick=()=>tournStart('archery');
$('#tourCv').addEventListener('pointerdown',()=>{if(!TN||TN.phase!=='play'||TN.tap!=null)return;tournTap()});
function tournTap(){if(TN.g==='joust'){const nd=Math.sin(TN.t*5.2);TN.tap=Math.round(Math.max(0,100-Math.abs(nd)*120));sfx('clang')}else{const [x,y]=archAim();const d=Math.hypot(x,y);TN.tap=Math.max(0,10-Math.floor(d*10));TN.hit=[x,y];sfx('bow')}}
function archAim(){const t=TN.t;return [Math.sin(t*2.1)*.75+TN.wind*Math.sin(t*.7),Math.sin(t*3.3+1)*.55]}
function tournLoop(ts){if(!TN||$('#tourScr').hidden)return;const dt=TN.last?Math.min(.05,(ts-TN.last)/1000):1/60;TN.last=ts;TN.t+=dt;const c=$('#tourCv'),g=c.getContext('2d'),w=c.width,h=c.height;g.setTransform(1,0,0,1,0,0);
 const bgn=TN.g==='joust'?'i_tourney_joust':'i_tourney_arch',bg=typeof ARTS!=='undefined'&&ARTS.has(bgn)&&artOn()?artImg(bgn):null;
 if(bg){const sc=Math.max(w/bg.width,h/bg.height);g.drawImage(bg,(w-bg.width*sc)/2,(h-bg.height*sc)/2,bg.width*sc,bg.height*sc)}else{
 const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#8ec4e8');sky.addColorStop(.55,'#d8ecf4');sky.addColorStop(.56,'#6a9a3a');sky.addColorStop(1,'#3e6a24');g.fillStyle=sky;g.fillRect(0,0,w,h);
 for(let k=0;k<7;k++){const x=w*(k+.5)/7;g.fillStyle=['#c0302a','#3a6ad8','#d8a020','#3aa060'][k%4];g.beginPath();g.moveTo(x-30,h*.5);g.lineTo(x,h*.32);g.lineTo(x+30,h*.5);g.fill();g.fillStyle='#efe6d0';g.fillRect(x-26,h*.5-2,52,h*.06)}}
 if(TN.phase==='pick'){requestAnimationFrame(tournLoop);return}
 if(TN.g==='joust')joustDraw(g,w,h);else archDraw(g,w,h);
 if(TN.phase==='play'){const dur=TN.g==='joust'?2.6:3.2;if(TN.t>=dur){const foe=TN.g==='joust'?Math.round(40+Math.random()*48):Math.max(0,Math.min(10,Math.round(4+Math.random()*6)));const me=TN.tap==null?0:TN.tap;TN.res.push([me,foe]);TN.phase='show';TN.t=0;
   $('#tourInfo').textContent=TN.g==='joust'?(TN.tap==null?`Too late! You never lowered your lance. ${foe} to your 0.`:me>foe?`Your lance shatters on his shield! ${me} to ${foe}.`:me===foe?`Both lances break! ${me} to ${foe}.`:`He strikes truer: ${foe} to your ${me}.`):(TN.tap==null?`You held your arrow too long! They score ${foe}.`:`You score ${me}. They score ${foe}.`);sfx(me>foe?'fanfare':'thud')}}
 else if(TN.phase==='show'&&TN.t>1.6){TN.step++;if(TN.step>=3)tournEnd();else{TN.phase='play';TN.t=0;TN.tap=null;TN.hit=null;TN.wind=(Math.random()-.5)*.6;$('#tourInfo').textContent=(TN.g==='joust'?'Pass ':'Arrow ')+(TN.step+1)+' of 3. Tap at the right moment!'}}
 requestAnimationFrame(tournLoop)}
function joustDraw(g,w,h){const gy=h*.86,painted=typeof artOn==='function'&&artOn()&&ARTS.has('i_tourney_joust');if(!painted){g.fillStyle='#7a5a34';g.fillRect(w*.06,gy-h*.18,w*.88,h*.035);for(let x=w*.06;x<w*.94;x+=w*.06)g.fillRect(x,gy-h*.18,w*.01,h*.18)}
 const p=TN.phase==='play'?Math.min(1,TN.t/2.6):1,mx=w*.5,s=h/90,an=TN.t*9;const xa=w*.1+(mx-w*.1-w*.07)*p,xb=w*.9-(w*.9-mx-w*.07)*p;
 for(const [x,f,o] of [[xa,1,0],[xb,-1,TN.foe.i]]){const civ=o===0?P[0].civ:(TN.foe&&TN.foe.civ),reg=PEOPLE[civ]||'west',fb=REGFB[reg];const ks=typeof artSprite==='function'&&artOn()?artSprite(['u_knight_'+civ,'u_knight_'+reg,fb?'u_knight_'+fb:null].filter(Boolean),o):null;
  if(ks){const H=s*46/(ks.bf||1),kw=ks.width*H/ks.height;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,gy,kw*.38,s*2.4,0,0,7);g.fill();g.save();g.translate(x,gy);g.scale(f,1);if(p<1)walkDraw(g,ks,kw,H,-H*.97,true,false,TN.t*13,true);else g.drawImage(ks,-kw/2,-H*.97,kw,H);g.restore()}
  else{g.save();g.translate(x,gy);g.scale(s,s);drawUnit(g,'knight',o,f,an,p<1?'walk':'idle',{vr:o?2:0},false);g.restore()}g.strokeStyle='#d8c8a0';g.lineWidth=s*1.4;g.beginPath();g.moveTo(x-f*s*2,gy-s*20);g.lineTo(x+f*s*26,gy-s*(p<1?19:23));g.stroke()}
 if(TN.phase==='show'){const r=TN.res[TN.res.length-1];g.fillStyle='rgba(255,240,200,.9)';for(let k=0;k<12;k++){const a=k/12*6.28;g.fillRect(mx+Math.cos(a)*(10+TN.t*80)*s/2,gy-s*21+Math.sin(a)*(10+TN.t*60)*s/2,s*1.5,s*1.5)}g.font=`bold ${h*.1}px serif`;g.textAlign='center';g.fillStyle=r[0]>r[1]?'#2a6a1a':'#8a1a1a';g.fillText(r[0]>r[1]?'Hit!':r[0]===r[1]?'Even!':'Unhorsed!',mx,h*.2)}
 if(TN.phase==='play'){const bw=w*.5,bx=w*.25,by=h*.08,bh=h*.07;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(bx,by,bw,bh);g.fillStyle='#f2cf6a';g.fillRect(bx+bw*.42,by,bw*.16,bh);g.fillStyle='#e8a040';g.fillRect(bx+bw*.32,by,bw*.1,bh);g.fillRect(bx+bw*.58,by,bw*.1,bh);
  const nd=TN.tap!=null?TN.lockN:Math.sin(TN.t*5.2);if(TN.tap!=null&&TN.lockN==null)TN.lockN=Math.sin(TN.t*5.2);g.fillStyle='#fff';g.fillRect(bx+bw*(.5+nd*.5)-3,by-4,6,bh+8)}else TN.lockN=null;tournScore(g,w,h)}
function archDraw(g,w,h){const cx=w*.5,cy=h*.55,R=h*.36;const rings=['#f4f0e8','#2a2a2a','#3a6ad8','#c0302a','#f2cf6a'];for(let k=0;k<5;k++){g.fillStyle=rings[k];g.beginPath();g.arc(cx,cy,R*(1-k*.2),0,7);g.fill()}
 g.fillStyle='#6a4a2a';g.fillRect(cx-R*.08,cy+R,R*.16,h-cy-R);for(const [k,[me]] of TN.res.entries()){const hp=TN.hits&&TN.hits[k];if(hp){g.fillStyle='#3a2a18';g.fillRect(cx+hp[0]*R-2,cy+hp[1]*R-2,5,5)}}
 g.font=`${h*.05}px sans-serif`;g.textAlign='left';g.fillStyle='#1a1a1a';g.fillText(`Wind ${TN.wind>0?'→':'←'} ${Math.abs(Math.round(TN.wind*20))}`,w*.04,h*.1);
 if(TN.phase==='play'){if(TN.tap!=null){TN.hits=TN.hits||[];if(TN.hits.length<=TN.step)TN.hits[TN.step]=TN.hit}else{const [x,y]=archAim();g.strokeStyle='#111';g.lineWidth=3;const px=cx+x*R,py=cy+y*R;g.beginPath();g.arc(px,py,R*.12,0,7);g.moveTo(px-R*.2,py);g.lineTo(px+R*.2,py);g.moveTo(px,py-R*.2);g.lineTo(px,py+R*.2);g.stroke()}}
 tournScore(g,w,h)}
function tournScore(g,w,h){const me=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[0]>r[1]?1:0):r[0]),0),fo=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[1]>r[0]?1:0):r[1]),0);g.font=`bold ${h*.06}px sans-serif`;g.textAlign='right';g.fillStyle='#1a1a1a';g.fillText(`You ${me} · ${TN.foe.civN} ${fo}`,w*.96,h*.1)}
function tournEnd(){TN.phase='done';const me=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[0]>r[1]?1:0):r[0]),0),fo=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[1]>r[0]?1:0):r[1]),0);const win=me>fo,p=P[0];
 let msg;if(win){p.res.gold+=200;p.unrest=Math.max(0,(p.unrest||0)-25);p.st.tourn=(p.st.tourn||0)+1;const champ=units.filter(u=>u.o===0&&isMil(u)&&!ud(u).hero&&(u.rank||0)<3&&(TN.g==='joust'?ud(u).tag==='cav':ud(u).tag==='arc')).sort((a,b)=>(b.xp||0)-(a.xp||0))[0]||units.filter(u=>u.o===0&&isMil(u)&&!ud(u).hero&&(u.rank||0)<3).sort((a,b)=>(b.xp||0)-(a.xp||0))[0];
  if(champ)gainXp(champ,RANKXP[(champ.rank||0)+1]-(champ.xp||0)+1);msg=`Victory! The crowd roars. +200 gold${champ?', and your champion rises in rank':''}.`;if(typeof chron==='function')chron(`Our champion won the ${TN.g==='joust'?'joust':'archery contest'} at the royal tournament.`);sfx('win')}
 else{p.res.gold+=50;p.unrest=Math.max(0,(p.unrest||0)-10);msg=me===fo?'A draw! The crowd enjoyed the show. +50 gold.':`The ${TN.foe.civN} champion wins this time. The crowd still had fun: +50 gold.`}
 $('#tourInfo').textContent=msg;$('#tourDone').hidden=false}
$('#tourDone').onclick=()=>{$('#tourScr').hidden=true;paused=false;TN=null};$('#tourX').onclick=()=>{$('#tourScr').hidden=true;paused=false;TN=null};
/* ---------- painted icons everywhere: build and train buttons, queues, encyclopedia, civ picker ---------- */
// each icon is made once per painting + team colour and reused (re-encoding all ~150 icons whenever any painting
// finished loading froze a phone for over a second, many times a game)
const PICC=new Map();
function paintIcon(kind,type,civ,col){if(typeof artOn!=='function'||!artOn())return null;const reg=PEOPLE[civ]||'west',fb=REGFB[reg],sty=CIVS[civ]?CIVS[civ].style:'west';let n,im;
 if(kind==='u'){if(type==='cog')type='merchant';if(U[type]&&U[type].art)type=U[type].art;const er=typeof S!=='undefined'&&S&&P&&P[0]?eraOf(0):'';const L=type==='sheep'?['a_sheep']:[er?'u_'+type+'_'+er:null,er==='e3'?'u_'+type+'_e2':null,'u_'+type+'_'+civ,'u_'+type+'_'+reg,fb?'u_'+type+'_'+fb:null,'u_'+type].filter(Boolean);[n,im]=artPick(L)}
 else{const d=B[type];if(!d||d.wall||d.road||type==='field')return null;const er=typeof S!=='undefined'&&S&&P&&P[0]?eraOf(0):'';[n,im]=artPick([er?'b_'+type+'_'+er:'','b_'+type+'_'+civ,'b_'+type+'_'+sty,type==='dock'?'e_dock':'b_'+type])}
 if(!n||!im)return null;const ck=kind+'|'+type+'|'+n+'|'+col;if(PICC.has(ck))return PICC.get(ck);const c=col?recolor(im,col):im;const q=document.createElement('canvas');q.width=q.height=64;const g=q.getContext('2d');
 if(kind==='u'){const bf=(typeof ARTMETA!=='undefined'&&ARTMETA[n])||1,tag=U[type]&&U[type].tag,top=im.height*(1-bf),bh=im.height-top;const s=Math.min(im.width,bh*(tag==='cav'?.78:tag==='shp'||tag==='sie'||tag==='ani'?1.1:.62));const sx=(im.width-s)/2,sy=tag==='shp'||tag==='sie'||tag==='ani'?Math.max(0,im.height-s):Math.max(0,top-s*.04);g.drawImage(c,sx,sy,s,Math.min(s,im.height-sy),2,2,60,60*Math.min(s,im.height-sy)/s)}
 else{const s=Math.max(im.width,im.height);g.drawImage(c,(im.width-s)/2,(im.height-s)/2,s,s,1,1,62,62)}
 const url=q.toDataURL('image/webp',.9);PICC.set(ck,url);return url}
let picKey='',picN=0,picQ=null,picAny=0;
// Icons are made a few at a time (about 5 ms of work per pass) so making them never freezes the game.
function refreshPaintedIcons(force){if(typeof ARTI==='undefined')return;const civ=(typeof S!=='undefined'&&S&&P&&P[0])?P[0].civ:(SETUP&&SETUP.civ)||'english';const col=(typeof S!=='undefined'&&S&&PCOL)?PCOL[0]:null;
 const loaded=Object.values(ARTI).filter(a=>a.ok).length,key=civ+'|'+col+'|'+((typeof S!=='undefined'&&S&&P&&P[0])?eraOf(0):'');
 if(force||key!==picKey||loaded!==picN){picKey=key;picN=loaded;picQ=[];for(const t in U)picQ.push(['u',t]);for(const t in B)picQ.push(['b',t]);picQ.civ=civ;picQ.col=col}
 if(!picQ)return;const t0=performance.now();
 while(picQ.length&&performance.now()-t0<5){const [k,t]=picQ.pop();const v=paintIcon(k,t,picQ.civ,picQ.col);if(v&&ICON[k+'_'+t]!==v){ICON[k+'_'+t]=v;picAny=1}}
 if(picQ.length)return;picQ=null;
 if(picAny){picAny=0;if(ICON.u_h_english)ICON.hero=ICON['u_h_'+civ]||ICON.hero;panelDirty=true;lastSig='';try{const bi=$('#bIdle img');if(bi&&ICON.u_villager)bi.src=ICON.u_villager}catch(e){}try{if(!$('#encScr').hidden&&typeof showEnc==='function')showEnc()}catch(e){}if(typeof S==='undefined'||!S||!running)civCardsPainted()}}
function civCardsPainted(){const el=$('#civs');if(!el)return;el.querySelectorAll('[data-c]').forEach(b=>{const k=b.dataset.c;const ic=paintIcon('b','tc',k,null);if(ic){const im=b.querySelector('img');if(im&&im.src!==ic)im.src=ic}})}
// warm the cache: start loading every civ's town centre and the current civ's people so the menus fill in fast
function warmArt(){if(typeof ARTS==='undefined')return;for(const k of Object.keys(CIVS)){artPick(['b_tc_'+k,'b_tc_'+CIVS[k].style])}}
setTimeout(warmArt,300);setInterval(()=>{try{if(picQ||(performance.now()/100|0)%10===0)refreshPaintedIcons(false)}catch(e){}},100);
{const _mk=makeIcons;makeIcons=function(...a){const r=_mk.apply(this,a);try{refreshPaintedIcons(true)}catch(e){}return r}}

/* ---------- "What's new": a short card after an update, and from the Help screen ---------- */
// newest first; add an entry (and raise VER) with every release
const VER=119;
const NEWS=[
 [119,'Sea missions fixed',['<b>Operation Breakwater: the fleet can sail.</b> On some maps your ships started in a small pond cut off from the sea, so the landing could never happen. Fleets in missions now always start on the open sea.','<b>The sea chapters really need ships.</b> In Across the Narrow Sea and The Far Shore a sandbar let both armies simply walk over. Those two chapters now have deep water all the way, as the story says.','<b>The computer picks real beaches.</b> Its transports no longer aim for a shore that only touches a lake.']],
 [118,'A smarter enemy air force',['<b>The computer builds a real air wing.</b> It used to order planes five at a time, could almost never afford it, and ended up with two or three. It now buys them one at a time.','<b>Its planes fly together.</b> They wait parked at the airfield, scramble when you raid the town, and otherwise fly out as a group or alongside an army that is already fighting, instead of trickling off alone.','<b>Paratroopers must jump from the air.</b> A transport plane parked on the ground can no longer drop paratroopers beside its own hangar: fly it over the target first.']],
 [117,'Farmers no longer get stuck',['<b>Boxed-in farmers free themselves.</b> A villager sent to a farm who could not reach it (a new building or wall had sealed them in) used to stand there doing nothing. They now step out to the nearest open ground and get to work, and a field that nobody can reach is left alone for a minute instead of being tried over and over.']],
 [116,'Airfields with a runway',['<b>Every airfield now has a landing strip.</b> It is laid out on free ground beside the hangar when you build the airfield: packed earth in the Great War, tarmac with markings from the World War on. Nothing can be built on it.','<b>Aircraft land on their own.</b> A plane with nothing to do flies home, comes in along the strip, taxis off and parks beside the hangar. New aircraft roll out of the hangar and wait there.','<b>They take off when you give an order.</b> Select parked aircraft and send them anywhere: each one taxis out and takes off down the strip, one at a time. Helicopters lift straight up.','<b>On the ground they are vulnerable.</b> Parked aircraft refuel and repair, burn no fuel, and can be attacked by anything, so guard your airfield. They still scramble by themselves if an enemy comes close.','<b>New painting.</b> From the World War the airfield is a steel hangar with a control tower and radar. Carrier aircraft park on the deck.']],
 [115,'Mouse buttons swapped, Loading Docks gone',['<b>Mouse on a computer.</b> Hold the <b>left</b> button and drag to move around the map. Hold the <b>right</b> button and drag to draw a box round your units. Single clicks are as before: left-click selects, right-click gives an order.','<b>Loading Docks are removed.</b> Troops board a transport ship from any beach again: tell them to board and the ship pulls in to the nearest shore, the soldiers form up beside it and go aboard one at a time. Any Loading Dock in a saved game is cleared away.']],
 [114,'Paratroopers, and towers in the water',['<b>The computer drops paratroopers.</b> From the World War age a computer player with an airfield flies its transport plane to your town, drops five paratroopers beside it (away from your towers where it can), flies home and comes back for more. Island powers keep a second plane. Anti-air and fighters stop them.','<b>Computer warships break sea walls.</b> A computer ship shut out by a wall or gate you built in the water now attacks it instead of sitting outside.','<b>Towers in the water.</b> You can now build a Stone Tower, Bombard Tower or Bunker in the water, as long as it stands right beside a wall, gate or another tower. Like sea walls they cost double, and builders work on them from the nearest bank. Use them to defend a wall across a cove.']],
 [113,'The computer\'s landings no longer stall',['<b>Transports get out of harbour.</b> On island maps the computer sometimes built its Loading Dock across the mouth of its own harbour and trapped its transports inside, so the army loaded up and never sailed. It now keeps the way to open sea clear, and if it ever does get boxed in it moves the Loading Dock.','<b>No more troops dumped at home.</b> A computer transport that cannot reach its beach picks another beach instead of unloading where it sits.']],
 [112,'Talk to the other leaders',['<b>Leader chat.</b> Tap the small speech-bubble button beside the allies button (or press <b>C</b> or <b>Enter</b> on a computer) to talk to any computer leader. The game pauses while you talk.','<b>Pick a tone or type your own words.</b> Be friendly, flatter, joke, boast, insult or threaten, or type anything you like and the leader reads the mood of it. Each leader answers in their own character.','<b>What you say matters.</b> Every leader keeps an opinion of you. Kind words and gifts of gold warm them up; insults and threats make them angry and can bring an attack sooner. A leader who likes you will agree to a truce, pay tribute, or even join your side; one who hates you will refuse.','<b>Ask their plans.</b> A friendly leader will tell you who they mean to attack next.']],
 [111,'Walls with towers, walls in water',['<b>Wall ends and corners are raised.</b> Every end, corner and junction of a wall now has a taller turret instead of the wall just stopping, in every style from palisade to concrete.','<b>Stone walls and gates can be built in water.</b> Drag a wall across a river, out from the shoreline, or across the mouth of a cove, up to 8 tiles from land. In water they cost double. Builders work on them from the nearest bank.','<b>Water gates.</b> A gate built in water opens for your ships and your allies\' ships and keeps enemy ships out.']],
 [110,'Across the water',['<b>New building: the Loading Dock.</b> Build it on the shore (Economy tab). Soldiers now board transport ships there and only there: they form up beside it and go aboard one at a time, with no more scrum on the beach. Destroy the enemy\'s Loading Dock and their army cannot sail until they build another. Ships can still unload on any beach.','<b>The computer comes by sea.</b> On island maps the computer often never built a harbour, or built one where no builder could reach, and its loaded ships could get stuck. It now finds a proper shore, builds a dock and a Loading Dock, and tries another beach if a landing fails. In test games it landed and beat an undefended island in 10 to 20 minutes.','Old saved games and missions that begin with transports are given a Loading Dock automatically.']],
 [109,'Your list, part one',['<b>Railways and roads can be picked back up.</b> If the builders stop part-way, select a villager and tap any unfinished piece: they finish that piece and the rest of the run.','<b>Railways curve.</b> Bends in the track now sweep round like a real line instead of meeting at a square corner.','<b>Gold, stone and iron deposits hold three times as much</b>, so one mine can carry you through the ages. (New games only.)','<b>Keep placing.</b> When placing a building there is a new Keep placing button: turn it on and the same building stays in hand, so you can put down a row of houses or towers. On a computer, hold Shift instead.','<b>Workers face their work.</b> Villagers mining, chopping and building, and soldiers fighting, now turn toward what they are working on; if it is behind them you see their back instead of them facing away from it.','<b>Tidier marching.</b> A group now keeps together on the way, each unit and ship heads for its own spot, and they stop shoving each other when they arrive.']],
 [108,'Campaign polish',['<b>Breakthrough (second campaign, chapter 3) is a fairer fight.</b> The fortified enemy began with a huge stockpile and had twice your army within five minutes. It now starts with less in the bank, so your tanks and engineers have a real chance to break the line.','Winning a campaign chapter by conquest now shows that chapter\'s own ending instead of the plain victory line.']],
 [107,'A real fight for the hill',['<b>King of the Hill games now finish.</b> The computer used to take the hill and then wander off, so the clock never ran and games dragged on for an hour with no winner. It now leaves a guard on the hill and you have to push them off. Expect a result in half an hour or so.','<b>Operation Skyfall can be won.</b> The mission promised a full army but gave you the same small force as the enemy, who then doubled theirs and ringed the town with towers in the first minute. You now start with a proper assault force and the enemy starts with less in the bank. It is still a hard fight: bring tanks and guns up first and use the paratroopers.','If your king dies in Regicide, or your last castle falls in Last Castle, the defeat screen now says so.']],
 [106,'A real Space Race',['<b>The Space Race mission is now a race.</b> Before, you won the moment your Space Programme was built, about 40 seconds in, and the rival never started one. Now a finished rocket must stand through its ten-minute countdown, the rival starts its own a few minutes in, and the first lift-off wins. Wreck their launch site or guard yours.','<b>Wonder games on Hard:</b> the computer now commits to a Wonder later in the game instead of never saving up for one, and looks further out for room to build it.']],
 [105,'Fairer battles',['<b>The five fixed-army battles are rebalanced.</b> In three of them you were badly outnumbered and the only sure way to win was to shell the objective from far away. You now get a bigger army in The Breach, Over the Top and Armoured Thrust.','<b>No more sniping the objective.</b> The keep, headquarters and command post are fortified, and if you shell them from out of reach the garrison comes out after your guns.','<b>The Field of Lances and the Narrow Sea are bigger fights</b> on both sides.','<b>The third star is fairer:</b> it now asks you to lose no more than a third of the army you started with, and the time star is tighter.']],
 [104,'Gates for friends',['<b>Allies can use each other\'s gates.</b> Your team-mates\' soldiers now walk through your gatehouses, and yours through theirs. Enemies are still shut out.','The gate you are about to place now shows as the real gatehouse, turned the way it will be built.']],
 [103,'Gatehouses',['<b>Gates are now proper gatehouses.</b> One building, three wall pieces long, with one big door right across it. It is the same in every age.','<b>Lay it across a wall</b> and it turns to match and takes the place of three pieces. Tap once; no dragging.','<b>The gate grows up with you:</b> timber palisade gate, stone gatehouse, Renaissance city gate, iron gates between brick pillars, and a modern checkpoint with a steel sliding gate. The doors swing open when your people come near.','Stronger too: a gatehouse has about twice the strength of the old gate and holds four archers. Fortress towns start with one on each side.','Old saved games: your single gates grow into gatehouses along their wall.']],
 [102,'Last Stand, battles and missiles',['<b>Last Stand</b> (Missions). One walled town against endless waves. Every third wave the world moves on an age, for you and for the attackers. Your best runs are kept.','<b>Five battles with fixed armies and no town</b> (Missions): a castle assault, a field battle of knights, a Great War trench attack, a fleet action and a modern armoured thrust. Each gives up to three stars.','<b>Missile Silo</b> (Modern age, Defence tab). Launch a long-range strike on any spot you have seen. Enemy Missile Batteries near the target may shoot it down, and yours protect you the same way. The computer builds silos on Hard.','<b>Watch the battle.</b> The end screen can replay the whole game as a time-lapse of the map.','<b>Leaders.</b> Every rival and ally now has a named leader with a painted portrait, who greets you, taunts you in their own style and appears on the Allies and rivals screen with advice on how they play.','<b>Allies ask for help.</b> They call for soldiers when their town is attacked and ask for resources when short, and repay you later.','<b>Tech tree as a chart.</b> Swipe through all ten ages with icons for every building, unit and upgrade.','Guns now kick back and flash along the barrel when they fire.']],
 [101,'Bridges, raids and lift-off',['<b>Set-piece battles in The Iron Century.</b> Breakthrough now opens against a real trench line with wire, bunkers and guns. The Far Shore gives you a fleet and two landing ships against a beach held by a coastal battery. The Last Offensive starts with an armoured spearhead in front of two prepared lines.','<b>Raid the railways.</b> Wreck an enemy goods train and its gold is yours. Guard your own line.','<b>The computer bridges rivers</b> when a narrow channel lies between it and you, and on Hard it rolls out a railway gun.','<b>The space race, live.</b> The rocket is assembled, fuelled and crewed as the clock runs, a ten-second countdown appears over the pad, and it lifts off before the victory.','<b>Night.</b> Searchlights sweep from late-age towers, bunkers and stations, and tanks and trains drive with headlights (with Seasons on).','New paintings: landing ships for every age, and the mercenary camp.']],
 [100,'The Iron Century',['<b>A second campaign: The Iron Century.</b> Five chapters from the first railways to the jet age (Campaign, second tab). Your best veterans, the Old Guard, follow you from chapter to chapter with their names, ranks and kills.','<b>Stars.</b> Every mission and chapter now awards up to three stars: for winning, for speed and for keeping your soldiers alive.','<b>Armoured Train and Railway Gun</b> (Railway Station, Great War). Tap anywhere and they steam to the nearest point on your track. The armoured train shells everything near the line; the railway gun flattens buildings from 22 tiles away.','<b>Bridges.</b> Drag a road or railway across a river and it becomes a bridge. Ships still pass underneath.','<b>Torpedo Boats</b> (Harbour, Great War): cheap, fast and deadly to battleships. <b>Coastal Battery</b> (Defence tab): a great gun that sinks ships before they reach your beach.','<b>Villages are painted.</b> The neutral villages you can win over are now a plain painted hamlet that changes with the age, and when you capture one it becomes houses of your own civilization.','<b>Victory report:</b> medals, an honour roll of your best veterans, and marks on the chart where you reached each age.','<b>Map editor:</b> start from a ready-made Mainland, Rivers, Islands or Highlands map, mirror your painting for a fair two-player map, undo, and place iron.']],
 [99,'Trains, engineers and the war at sea',['<b>Trains.</b> Build a Railway Station at each end of your track (Economy tab, needs Railways). A Goods Train runs between them by itself and earns gold on every run. Send soldiers inside a station and press Troops to ride them down the line on a troop train with flat wagons of guns and tanks.','<b>Combat Engineers</b> (Barracks, Great War): they find hidden mines, dig them up and cut barbed wire.','<b>Submarines now run submerged.</b> The enemy cannot see one until a destroyer, another submarine or an aircraft is close, or it fires.','<b>Three new missions:</b> The King\'s Road, The Iron Road and Operation Breakwater.','<b>Computer players reach the World War and Modern ages</b> in a normal game: they trade, build factories and run trains when their gold runs out.','<b>Aircraft fly higher</b>, well above the treetops, and are always drawn over trees and roofs.','You can open this list again from Help.']],
 [98,'The computer digs in',['From the Great War on, computer players (Normal and harder) hold manned trenches with barbed wire in front and lay hidden mines on the approach.','They research and build railways.','Siege towers and ladders no longer get over barbed wire.']],
 [97,'Smarter, steadier computer players',['Computer players sell surplus at the market and reach the later ages sooner.','Fixed the last cases of soldiers and villagers freezing in place.','Market prices slowly recover after heavy selling.']]];
function newsShow(since,all){const list=NEWS.filter(n=>all||n[0]>since).slice(0,all?6:3);if(!list.length)return false;
 $('#newsBody').innerHTML=list.map(n=>`<h3>Version ${n[0]}: ${n[1]}</h3><ul>${n[2].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('');$('#newsScr').hidden=false;const c=$('#newsScr .card');if(c)c.scrollTop=0;return true}
$('#newsClose').onclick=()=>{$('#newsScr').hidden=true};$('#newsBtn').onclick=()=>{$('#helpScr').hidden=true;newsShow(0,true)};
// returning players see what changed since the version they last opened; a first-time player is not bothered with it
setTimeout(()=>{try{const seen=+localStorage.getItem('boc-ver')||0;if(seen>=VER)return;const old=seen||localStorage.getItem('boc-ach')||localStorage.getItem('boc-career');localStorage.setItem('boc-ver',VER);
 if(old&&!running&&!$('#title').hidden)newsShow(seen||VER-2)}catch(e){}},700);
// ---- trains ----
// A Railway Station sits beside the track. Two stations joined by an unbroken line of rails are "linked".
// Goods trains (built at a station) shuttle between the two farthest linked stations and earn gold on every run.
// Troop trains: soldiers go inside a station, the player picks a linked station, and a train carries them there.
// A train is a unit, but it never path-finds: it runs along a list of rail tiles (u.rt.route).
const railRing=b=>{const out=[];for(let y=b.y-1;y<=b.y+b.h;y++)for(let x=b.x-1;x<=b.x+b.w;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM&&roadM[i]===2)out.push(i)}return out};
const RDX=[1,-1,0,0,1,1,-1,-1],RDY=[0,0,1,-1,1,-1,1,-1];
const RLC=new Map();
function railLinks(st){const hit=RLC.get(st.id);if(hit&&hit.t===S.tick&&hit.s===S)return hit.l;if(RLC.size>60)RLC.clear();if(roadDirty)roadSync();const out=[],start=railRing(st);RLC.set(st.id,{t:S.tick,s:S,l:out});if(!start.length)return out;
 const prev=new Map(),q=[];for(const i of start){prev.set(i,-1);q.push(i)}
 for(let h=0;h<q.length&&h<6000;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<8;k++){const x=cx+RDX[k],y=cy+RDY[k];if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM[i]!==2||prev.has(i))continue;prev.set(i,c);q.push(i)}}
 for(const b of blds){if(b===st||b.o!==st.o||b.type!=='station'||b.built<1)continue;let end=-1,bl=1e9;for(const i of railRing(b)){if(!prev.has(i))continue;let n=0,c=i;while(c!==-1&&n<4000){c=prev.get(c);n++}if(n<bl){bl=n;end=i}}
  if(end<0)continue;const path=[];let c=end;while(c!==-1){path.push(c);c=prev.get(c)}path.reverse();if(path.length>=3)out.push({b,path,len:path.length})}
 out.sort((a,b)=>b.len-a.len);return out}
const trainSt=u=>{let best=null,bd=7;for(const b of blds){if(b.o!==u.o||b.type!=='station'||b.built<1)continue;const d=Math.hypot(b.x+1-u.x,b.y+1-u.y);if(d<bd){bd=d;best=b}}return best};
function trainPlace(u){const r=u.rt,n=r.route.length-1,s=clamp(r.s,0,n),i=Math.min(n-1,Math.floor(s)),f=s-i,a=r.route[i],b=r.route[i+1];const ax=a%W+.5,ay=((a/W)|0)+.5,bx=b%W+.5,by=((b/W)|0)+.5;
 u.x=ax+(bx-ax)*f;u.y=ay+(by-ay)*f;const dx=(bx-ax)*r.dir;if(Math.abs(dx)>.01)u.face=dx<0?-1:1}
function trainRoute(u){const st=(u.rt&&ents.get(u.rt.a))||trainSt(u);if(!st||st.dead||st.type!=='station'){u.rt=null;return false}const L=railLinks(st);if(!L.length){u.rt=null;if(u.o===0)toastOnce('trainline','The train has nowhere to go. Join this station to a second station with railway track.',60);return false}
 u.rt={route:L[0].path,s:0,dir:1,a:st.id,b:L[0].b.id,wait:2,cut:0};trainPlace(u);return true}
function trainGone(u){u.dead=true;ents.delete(u.id);const i=units.indexOf(u);if(i>=0)units.splice(i,1);P[u.o].pop--;const k=sel.indexOf(u.id);if(k>=0){sel.splice(k,1);panelDirty=true}}
function trainUnload(u,b){const ids=(u.cargo||[]).filter(id=>ents.has(id));const at=b&&!b.dead?b:{x:u.x|0,y:u.y|0,w:1,h:1,o:u.o};for(const id of ids){const c=ents.get(id),p=freeAround(at)||{x:u.x,y:u.y};c.gar=0;c.x=p.x+(Math.random()-.5)*.5;c.y=p.y+(Math.random()-.5)*.5;c.path=null;c.task=null;c.home={x:c.x,y:c.y}}u.cargo=[]}
function trainRun(u,dt){if(U[u.type].rfree)return freeRun(u,dt);u.task=null;u.path=null;const r=u.rt;
 if(!r||!r.route||r.route.length<2){if(u.cargo&&u.cargo.length)trainUnload(u,null);if((u.rtT||0)>S.t)return;u.rtT=S.t+2.5;trainRoute(u);return}
 trainPlace(u);if(r.wait>0){r.wait-=dt;return}
 const n=r.route.length-1;let s=r.s+r.dir*uSpd(u)*dt;const look=r.route[clamp(Math.round(s+r.dir*.6),0,n)];
 if(roadDirty)roadSync();if(roadM[look]!==2){/* the line is cut ahead */r.wait=1.5;if(++r.cut>4){if(u.o===0)toastOnce('traincut','A train is stuck: the railway line is broken.',40);if(r.troop){trainUnload(u,null);trainGone(u);return}u.rt={a:r.a};u.rtT=S.t+3}return}
 r.cut=0;u.mv=1;u.an+=dt*8;
 if(s>=n||s<=0){r.s=clamp(s,0,n);trainPlace(u);const A=ents.get(r.a),Bb=ents.get(r.b),dest=r.dir>0?Bb:A;
  if(r.troop){trainUnload(u,dest);if(u.o===0)sfx('ready');fx.push({k:'smoke',x:u.x,y:u.y,t:0,life:1.2,s:.8});trainGone(u);return}
  if(!A||!Bb||A.dead||Bb.dead||A.o!==u.o||Bb.o!==u.o){u.rt={a:A&&!A.dead?r.a:r.b};u.rtT=S.t+1;return}
  const d=Math.min(70,Math.hypot(A.x-Bb.x,A.y-Bb.y)),g=Math.max(10,Math.round(.022*d*d*embMul(u.o)*(P[u.o].m.trade||1)));P[u.o].res.gold+=g;P[u.o].st.gath+=g;P[u.o].st.rail=(P[u.o].st.rail||0)+g;if(u.o===0&&isVisibleTo0(u))fx.push({k:'gold',x:u.x,y:u.y,t:0,life:1.2,v:g});
  r.dir=-r.dir;r.wait=4;r.runs=(r.runs||0)+1;/* a new, longer line? take it at the home station */if(r.dir>0&&r.runs%4===0){const L=railLinks(A);if(L.length&&L[0].b.id!==r.b){u.rt={route:L[0].path,s:0,dir:1,a:A.id,b:L[0].b.id,wait:3,cut:0,runs:r.runs}}}return}
 r.s=s;trainPlace(u);
 if(SETS.gfx>0&&P[u.o].phase<8&&(u.puff=(u.puff||0)-dt)<=0&&vis[(u.y|0)*W+(u.x|0)]){u.puff=.35;fx.push({k:'smoke',x:u.x,y:u.y-.5,t:0,life:1.3,s:.42})}}
// the player sends the soldiers waiting in a station to a linked station
function trainSend(st,destId){const L=railLinks(st).find(l=>l.b.id===destId);if(!L){if(st.o===0)toast('That station is no longer joined to this one.','bad');return false}const ids=st.gar.filter(id=>ents.has(id));if(!ids.length){if(st.o===0)toast('Send soldiers inside the station first: select them, then tap the station.','bad');return false}
 const a=L.path[0],u=mkUnit('train',st.o,a%W+.5,((a/W)|0)+.5);u.hp=uMaxHp(u);u.rt={route:L.path,s:0,dir:1,a:st.id,b:destId,wait:1.2,cut:0,troop:1};u.cargo=ids;for(const id of ids)ents.get(id).gar=u.id;st.gar=[];calcPop(P[st.o]);if(st.o===0){sfx('horn');panelDirty=true}return u}
const compass8=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,sx=dx-dy,sy=dx+dy;return ['east','south-east','south','south-west','west','north-west','north','north-east'][((Math.round(Math.atan2(sy,sx*2)/(Math.PI/4))%8)+8)%8]};
function stationPanel(b){if(b.built<1)return ['',''];const L=railLinks(b);let h='';if(!L.length)h+=`<div class="hint">No other station on this line yet. Lay railway track from beside this station to a second station.</div>`;
 else{for(const l of L)h+=btn('rsend:'+l.b.id,'u_train','Troops '+compass8(b,l.b),null,b.gar.length>0,'',l.len+' tiles');h+=`<div class="hint">Goods trains earn gold on every run between stations. To move soldiers by rail, send them inside this station, then pick where they go.</div>`}
 return [h,'rl'+L.map(l=>l.b.id).join('.')+':'+b.gar.length]}
// draw: locomotive and two wagons strung along the route
function trainPieces(u){const r=u.rt,out=[];if(!r||!r.route||r.route.length<2){out.push({x:u.x,y:u.y,mx:u.face<0?-1:1,my:0,k:0});return out}const n=r.route.length-1;
 const at=s=>{s=clamp(s,0,n);const i=Math.min(n-1,Math.floor(s)),f=s-i,a=r.route[i],b=r.route[i+1];return [a%W+.5+((b%W)-(a%W))*f,((a/W)|0)+.5+(((b/W)|0)-((a/W)|0))*f]};
 for(let k=0;k<(u.type==='railgun'?2:r.troop?4:3);k++){const s=r.s-r.dir*k*1.02;if(k&&(s<0||s>n))continue;const p=at(s),q=at(s+r.dir*.5),q0=at(s-r.dir*.5);let mx=q[0]-q0[0],my=q[1]-q0[1];if(Math.abs(mx)+Math.abs(my)<.01){mx=r.dir;my=0}out.push({x:p[0],y:p[1],mx,my,k})}return out}
function drawTrain(g,u){const ps=trainPieces(u).map(q=>{const p=PJ(q.x,q.y,0);return Object.assign(q,{px:p[0],py:p[1]})}).sort((a,b)=>a.py-b.py);const e3=P[u.o].phase>=8;
 for(const q of ps){const sx=q.mx-q.my,sy=q.mx+q.my,f=sx<-.001?-1:1,back=sy<-.001;/* troop trains: flat wagons of guns or tanks with a covered wagon for the men; goods trains carry a flat wagon from the Great War */const flat=q.k&&(u.rt&&u.rt.troop?q.k!==2:q.k===2&&P[u.o].phase>=7),base=u.type==='atrain'?(q.k?'u_awagon':'u_atrain'):u.type==='railgun'&&q.k?'u_railgun':!q.k?'u_train':flat?'u_flatcar':'u_railcar',nm=e3?[base+'_e3',base]:[base];let c=artOn()?(back?artSprite(nm.map(n=>n+'_b'),u.o):null)||artSprite(nm,u.o):null;
  g.save();g.translate(q.px,q.py);g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,0,19,6,0,0,7);g.fill();g.scale(f,1);
  if(c){/* sized by length, so the engine and its wagons match */const w=(u.type==='railgun'&&q.k?72:u.type==='atrain'?56:q.k?50:(e3?58:62))*(back?.86:1),Hh=w*c.height/c.width;g.drawImage(mipOf(c,Hh*cam.z*DPR),-w/2,-Hh*.8,w,Hh)}
  else{/* no painting yet: a simple engine or wagon */const col=PCOL[u.o]||'#888';g.fillStyle=q.k?'#5a4632':'#2c2c30';g.fillRect(-15,-17,30,13);g.fillStyle=col;g.fillRect(-15,-9,30,3);if(!q.k){g.fillStyle='#1c1c20';g.fillRect(7,-25,5,9);g.fillRect(-15,-24,11,8)}g.fillStyle='#15151a';for(const wx of [-10,0,10]){g.beginPath();g.arc(wx,-2.5,3.2,0,7);g.fill()}}
  g.restore()}}
// the computer: a station at each end of its longest line, then goods trains for the gold
function aiStation(p,ai,mb,R){if(ai.t%30!==17||p.techs.indexOf('railways')<0)return;const o=p.i,sts=mb.filter(b=>b.type==='station');if(roadDirty)roadSync();
 if(sts.length<2){if(mb.some(b=>b.type==='station'&&b.built<1)||!afford(p,B.station.cost))return;const rails=mb.filter(b=>b.type==='rail'&&b.built>=1);if(rails.length<12)return;
  const bfs=s=>{const prev=new Map([[s,-1]]),q=[s];for(let h=0;h<q.length&&h<5000;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<8;k++){const x=cx+RDX[k],y=cy+RDY[k];if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM[i]!==2||prev.has(i))continue;prev.set(i,c);q.push(i)}}return [q,prev]};
  let ends;if(sts.length){const rg=railRing(sts[0]);if(!rg.length)return;const [q]=bfs(rg[0]);ends=[q[q.length-1]]}else{const r0=rails[0],[q1]=bfs(r0.y*W+r0.x),far=q1[q1.length-1],[q2,pv]=bfs(far);if(q2.length<12)return;ends=[far,q2[q2.length-1]]}
  const sv=ai.saving;ai.saving=false;for(const e of ends){const ex=e%W,ey=(e/W)|0;let done=false;for(let r=1;r<=2&&!done;r++)for(let y=ey-r-1;y<=ey+r&&!done;y++)for(let x=ex-r-1;x<=ex+r&&!done;x++){/* the 2x2 footprint must touch the end of the line without sitting on track */if(ex<x-1||ex>x+2||ey<y-1||ey>y+2)continue;let onRail=false;for(let yy=y;yy<y+2;yy++)for(let xx=x;xx<x+2;xx++)if(xx<0||yy<0||xx>=W||yy>=H||roadM[yy*W+xx])onRail=true;if(onRail||!canPlace('station',x,y,o,0))continue;
    const ws=units.filter(u=>u.o===o&&ud(u).tag==='vil'&&!u.gar&&(!u.task||u.task.k==='gather'));if(!ws.length)break;ws.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));pay(p,B.station.cost);const b=mkBld('station',o,x,y,false),v=ws[0];v.task={k:'build',id:b.id,q:[],prev:v.task&&v.task.k!=='build'?v.task:null};v.path=null;done=true}
   if(done)break}ai.saving=sv;return}
 const built=sts.filter(b=>b.built>=1);if(built.length<2)return;const st=built.find(b=>railLinks(b).length);if(!st)return;const trains=units.filter(u=>u.o===o&&u.type==='train'&&!(u.rt&&u.rt.troop)).length+mb.reduce((a,b)=>a+b.queue.filter(q=>q.u==='train').length,0);
 aiArmTrain(p,ai,st);
 if(trains<1+(ai.diff>1?1:0)&&p.popCap-p.pop>0){const c=costOf(p,U.train.cost,'u','train');if(afford(p,c)&&!st.queue.length){pay(p,c);st.queue.push({u:'train',p:0})}}}
/* ---------- armoured trains, railway guns, bridges ---------- */
// Armed rail units ("free" trains) go wherever the track goes: an order to move or attack sends them to the rail tile nearest that point.
function railNear(x,y,R){if(roadDirty)roadSync();let best=-1,bd=R;const x0=Math.max(0,Math.floor(x-R)),x1=Math.min(W-1,Math.ceil(x+R)),y0=Math.max(0,Math.floor(y-R)),y1=Math.min(H-1,Math.ceil(y+R));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(roadM[i]!==2)continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best=i}}return best}
function railGo(u,tx,ty){const from=railNear(u.x,u.y,2.6);if(from<0)return false;const prev=new Map([[from,-1]]),q=[from];let best=from,bd=Math.hypot(from%W+.5-tx,((from/W)|0)+.5-ty);
 for(let h=0;h<q.length&&h<9000;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<8;k++){const x=cx+RDX[k],y=cy+RDY[k];if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM[i]!==2||prev.has(i))continue;prev.set(i,c);q.push(i);const d=Math.hypot(x+.5-tx,y+.5-ty);if(d<bd-.01){bd=d;best=i}}}
 const path=[];let c=best;while(c!==-1){path.push(c);c=prev.get(c)}path.reverse();
 if(path.length<2){/* already there: keep the old route so the wagons stay strung out behind */return true}
 /* keep a little of the old route behind the engine so the wagons do not jump */u.rt={route:path,s:0,dir:1,free:1};trainPlace(u);return true}
function freeRun(u,dt){const d=U[u.type],t=u.task;u.path=null;u.task=null;
 if(!u.rt){const i=railNear(u.x,u.y,7);if(i<0){if(u.o===0)toastOnce('norail','The '+d.n+' needs railway track beside the station.',60);return}u.x=i%W+.5;u.y=((i/W)|0)+.5;u.rt={route:[i],s:0,dir:1,free:1};railGo(u,u.x+(u.id%2?5:-5),u.y+((u.id%3)-1)*5);return}
 if(t){if(t.k==='move'){u.aim=0;railGo(u,t.x,t.y)}else if(t.k==='atk'){const e=ents.get(t.id);if(e&&!e.dead){u.aim=e.id;const c=ec(e);railGo(u,c.x,c.y)}}}
 const r=u.rt,n=r.route.length-1;let moving=false;
 if(n>=1&&r.s<n){let s=Math.min(n,r.s+uSpd(u)*dt);const look=r.route[clamp(Math.round(s+.6),0,n)];if(roadDirty)roadSync();
  if(roadM[look]!==2){/* the line is cut ahead: stop here */r.route=r.route.slice(0,Math.max(2,Math.floor(r.s)+1));r.s=Math.min(r.s,r.route.length-1)}
  else{r.s=s;moving=true;u.mv=1;u.an+=dt*8;u.setT=S.t+1.6;if(SETS.gfx>0&&(u.puff=(u.puff||0)-dt)<=0&&vis[(u.y|0)*W+(u.x|0)]){u.puff=.4;fx.push({k:'smoke',x:u.x,y:u.y-.5,t:0,life:1.3,s:.42})}}
  }
 if(n>=1)trainPlace(u);
 if(u.cd>0||peace())return;if(d.still&&(moving||u.setT>S.t)){u.cd=.3;return}
 const rng=uRng(u),dist=e=>e.k==='b'?rectDist(u.x,u.y,e.x,e.y,e.w,e.h):Math.hypot(e.x-u.x,e.y-u.y),ok=e=>e&&!e.dead&&isEnemy(u.o,e.o)&&dist(e)<=rng&&dist(e)>=(d.minR||0)&&!(e.k==='u'&&(e.air||e.gar||camoOn(e)));
 let e=u.aim?ents.get(u.aim):null;if(u.aim&&(!e||e.dead||!isEnemy(u.o,e.o)))u.aim=0;
 if(!ok(e)){e=null;if(d.still){/* the big gun looks for buildings first */let bd=1e9;for(const b of blds){if(B[b.type].flat||B[b.type].wall||!ok(b))continue;const dd=dist(b);if(dd<bd){bd=dd;e=b}}if(!e)for(const x of units){if(!ok(x)||x.nav&&0)continue;const dd=dist(x);if(dd<bd){bd=dd;e=x}}}
  else{const x=nearestEnemy(u,rng,true);if(ok(x))e=x}}
 if(!e){u.cd=.5;return}const c=ec(e);u.face=c.x<u.x?-1:1;shoot(u.x,u.y-.6,e,dmgTo(uAtk(u),'p',d.bon||null,e),u.o,u.id,'ball',d.splash||0);u.cd=uRate(u);u.swing=.3;if(e.o===0&&e.k==='b')alertAttack(e)}
// the computer: one armoured train on a linked line from the Great War, sent to wherever the enemy is nearest its track
function aiArmTrain(p,ai,st){aiRailGun(p,ai,st);const o=p.i;if(p.phase<7||ai.diff<1)return;const mine=units.filter(u=>u.o===o&&u.type==='atrain');
 for(const u of mine){const r=u.rt;if(!r||r.s<r.route.length-1)continue;let best=null,bd=34;for(const e of units){if(!isEnemy(o,e.o)||e.gar||e.air)continue;const dd=Math.hypot(e.x-u.x,e.y-u.y);if(dd<bd&&dd>uRng(u)*.7){bd=dd;best=e}}if(best)u.task={k:'move',x:best.x,y:best.y}}
 if(mine.length<(ai.diff>2?2:1)&&!ai.saving&&p.popCap-p.pop>2&&!st.queue.length&&unitOk(p,'atrain',st)){const c=costOf(p,U.atrain.cost,'u','atrain');if(afford(p,c)&&p.res.gold>c.gold+300){pay(p,c);st.queue.push({u:'atrain',p:0})}}}
/* ---- bridges: a road or railway dragged across water stands on piers ---- */
function bridgeOk(x,y){/* next to dry land or another piece of road, and never more than 7 tiles from a bank */let near=false;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if((ter[j]!==1&&ter[j]!==4)||(occ[j]&&ents.get(occ[j])&&B[ents.get(occ[j]).type].road)){near=true;break}}if(!near)return false;
 for(let r=1;r<=7;r++)for(let k=0;k<4;k++){const nx=x+DX[k]*r,ny=y+DY[k]*r;if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(ter[j]!==1&&ter[j]!==4&&!(brM&&brM[j]))return true}return false}
function bridgeSync(){if(!brM||brM.length!==N)brM=new Uint8Array(N);else brM.fill(0);for(const b of blds){if(!B[b.type].road)continue;const i=b.y*W+b.x;if(ter[i]===1)b.br=1;if(!b.br)continue;if(b.built>=1){if(ter[i]!==2){ter[i]=2;/* land joined: the island map must be worked out again */isleFor=null}brM[i]=1}else brM[i]=2}}
function bridgeGone(b){const i=b.y*W+b.x;ter[i]=1;isleFor=null;if(brM)brM[i]=0;for(const u of units.slice()){if(u.dead||u.gar||u.nav||u.air||U[u.type].rail||(u.x|0)!==b.x||(u.y|0)!==b.y)continue;let spot=null;for(let r=1;r<=4&&!spot;r++)for(let dy=-r;dy<=r&&!spot;dy++)for(let dx=-r;dx<=r&&!spot;dx++){const x=b.x+dx,y=b.y+dy;if(x<0||y<0||x>=W||y>=H)continue;if(pass(y*W+x,u.o,0))spot={x:x+.5,y:y+.5}}
  if(spot){u.x=spot.x;u.y=spot.y;u.path=null}else kill(u,-1)}}
function bridgeDraw(g,b,p){const e=eraOf(b.o),deck=e==='e2'||e==='e3'?'#6a6e74':e==='e1'?'#9c968a':'#8a6a42',side=e==='e2'||e==='e3'?'#3c4046':e==='e1'?'#6e695f':'#5a4228',x=p[0],y=p[1],d=6;
 g.fillStyle=side;g.beginPath();g.moveTo(x-HW-3,y+HH);g.lineTo(x,y+2*HH+2);g.lineTo(x+HW+3,y+HH);g.lineTo(x+HW+3,y+HH+d);g.lineTo(x,y+2*HH+2+d);g.lineTo(x-HW-3,y+HH+d);g.closePath();g.fill();
 g.fillStyle='#2e2a26';for(const [px,py] of [[x-HW*.5,y+HH*1.5],[x+HW*.5,y+HH*1.5]]){g.fillRect(px-2.5,py+d-1,5,9)}
 g.fillStyle=deck;g.beginPath();g.moveTo(x,y-2);g.lineTo(x+HW+3,y+HH);g.lineTo(x,y+2*HH+2);g.lineTo(x-HW-3,y+HH);g.closePath();g.fill()}
// the computer guards its harbour with one coastal battery from the Great War
function aiCoast(p,ai,mb){if(ai.t%45!==23||p.phase<7||ai.diff<1||ai.saving)return;if(mb.some(b=>b.type==='coastgun'))return;const dk=mb.find(b=>b.type==='dock'&&b.built>=1);if(!dk||!afford(p,B.coastgun.cost)||p.res.gold<700)return;aiBuild(p,'coastgun',dk.x,dk.y,2,7)}
/* ---------- second campaign: The Iron Century (Industrial to Modern), and the Old Guard ---------- */
// The Old Guard: the best veterans alive at the end of a chapter march into the next one with their names, ranks and kills.
let GUARD=null;try{GUARD=JSON.parse(localStorage.getItem('boc-guard')||'null')}catch(e){}
function guardSave(ci){const list=units.filter(u=>u.o===0&&!u.dead&&u.vn&&(u.rank||0)>=1&&!ud(u).hero&&!u.nav&&!u.air&&!U[u.type].rail).sort((a,b)=>b.xp-a.xp).slice(0,8).map(u=>({t:u.type,xp:Math.round(u.xp),r:u.rank,vn:u.vn,ve:u.ve||'',k:u.kills||0}));
 if(GUARD&&GUARD.from>ci)return list;/* replaying an early chapter does not wipe a later guard */GUARD={from:ci,list};try{localStorage.setItem('boc-guard',JSON.stringify(GUARD))}catch(e){}return list}
function guardArrive(ci){if(!GUARD||!GUARD.list||!GUARD.list.length||GUARD.from>=ci)return;const p=P[0],tc=blds.find(b=>b.o===0&&(b.type==='tc'||b.type==='castle'));if(!tc)return;let n=0;
 for(const g of GUARD.list){let t=eraType(p,g.t);if(!U[t]||U[t].ph>p.phase+1)t=g.t;if(!U[t])continue;const q=freeAround(tc)||{x:tc.x+2,y:tc.y+3},u=mkUnit(t,0,q.x,q.y);u.xp=g.xp;u.rank=g.r;u.vn=g.vn;if(g.ve)u.ve=g.ve;u.kills=g.k;u.hp=uMaxHp(u);u.guard=1;n++}
 calcPop(p);if(n)setTimeout(()=>toast(`The Old Guard reports for duty: ${n} veteran${n===1?'':'s'} from your last battle.`,'good'),1500)}
const CAMP2=[
 {id:'k1',n:'Iron and Steam',intro:'A new century. Smoke rises over the kingdom your ancestors won with swords, and the railway has come. Whoever lays track first will own the trade of the whole land, and pay for the army that keeps it.',
  goal:'Within 20 minutes: earn 500 gold with goods trains and raise 15 soldiers. Lay railway between two stations; the Railways research is already yours.',outro:'The first train whistles into the station to cheers. The kingdom runs on iron now.',
  o:{map:'mainland',size:'s',rivals:1,diff:0,peace:22,res:'std',vmode:'conquest',startAge:6},setup(){const p=P[0];for(const t of ['caravan','banking','jointstock','railways'])if(p.techs.indexOf(t)<0)p.techs.push(t);recomputeMods(p);p.res.wood+=900;p.res.stone+=500;p.st.rail=0;S.mission.end=20*60},
  tick(m){const p=P[0],g=Math.round(p.st.rail||0),a=units.filter(u=>u.o===0&&isMil(u)).length;if(!blds.some(b=>b.o===0&&b.type==='tc'))return 'Your town fell.';if(g>=500&&a>=15)return 'win';if(S.t>=m.end)return 'The rival company finished its line first.';const ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;return [`<b>Ch. 1 · Iron and Steam</b> · ${fmt(m.end-S.t)} left`,`${ck(g>=500,'Train gold '+g+'/500')}  ${ck(a>=15,'Soldiers '+a+'/15')}`]}},
 {id:'k2',n:'The Long Front',intro:'The great powers are at war and the front has reached your border. The enemy will throw wave after wave at your town. There is no glory here, only trenches, wire, machine guns and the order to hold.',
  goal:'Hold your town for 13 minutes. Dig trenches, string wire, build bunkers and keep your guns behind them.',outro:'The guns fall silent at last. The line held, and every man who held it will remember.',
  o:{map:'highlands',size:'s',rivals:1,diff:1,peace:0,res:'high',vmode:'conquest',startAge:7},setup(){const foe=P[1];foe.ai=null;const tc=blds.find(b=>b.o===0&&b.type==='tc');for(const t of ['rifleman','rifleman','rifleman','rifleman','mgun','mgun','engineer']){const q=freeAround(tc);if(U[t])mkUnit(t,0,q.x,q.y)}calcPop(P[0]);Object.assign(S.mission,{end:13*60,next:110,wave:0})},
  tick(m){const tc=blds.find(b=>b.o===0&&b.type==='tc');if(!tc)return 'The line broke and the town fell.';if(S.t>=m.end)return 'win';
   if(S.t>=m.next){m.wave++;m.next=S.t+72;const ftc=blds.find(b=>b.o===1&&(b.type==='tc'||b.type==='castle'))||{x:W-8,y:H-8},n=4+m.wave*2,list=[];for(let j=0;j<n;j++)list.push(j%5===4?'mgun':'rifleman');if(m.wave>=3)list.push('artillery');if(m.wave>=5){list.push('tank');list.push('armcar')}if(m.wave>=7)list.push('tank','artillery');
    const sp=spotsNear({x:ftc.x+2,y:ftc.y+2},list.length+4,0);list.forEach((t,j)=>{if(!U[t])return;const q=sp[j%Math.max(1,sp.length)]||{x:ftc.x,y:ftc.y},u=mkUnit(t,1,q.x,q.y);u.hp=uMaxHp(u);u.task={k:'atk',id:tc.id}});calcPop(P[1]);toast(`Wave ${m.wave}: the enemy is coming over the top!`,'bad');sfx('horn')}
   return [`<b>Ch. 2 · The Long Front</b> · hold for ${fmt(m.end-S.t)}`,`Wave ${m.wave} · next attack in ${fmt(m.next-S.t)} · trenches, wire and bunkers stop infantry`]}},
 {id:'k3',n:'Breakthrough',intro:'Three years of mud. Now the factories have sent something new: steel machines that crawl over wire and trenches. Your engineers will clear the mines, your tanks will break the line, and the railway will bring up the guns.',
  goal:'Destroy the fortified enemy town. You have tanks and engineers; build stations for an armoured train and a railway gun.',outro:'The line is broken and the enemy streams back in rout. The age of the trench is over.',
  o:{map:'steppe',size:'s',rivals:1,diff:1,peace:3,res:'high',vmode:'conquest',startAge:7},setup(){const foe=P[1];if(foe.ai)foe.ai.pers='turtle';for(const r of ['food','wood','gold'])foe.res[r]=Math.min(foe.res[r],900);foe.res.stone=Math.min(foe.res.stone,300);const p=P[0];if(p.techs.indexOf('railways')<0)p.techs.push('railways');recomputeMods(p);const tc=blds.find(b=>b.o===0&&b.type==='tc');for(const t of ['tank','tank','tank','engineer','engineer','engineer','engineer']){const q=freeAround(tc);if(U[t])mkUnit(t,0,q.x,q.y)}p.res.oil=(p.res.oil||0)+300;calcPop(p)},
  tick(){return ['<b>Ch. 3 · Breakthrough</b>','Destroy the fortified town. Engineers find mines and cut wire; a railway gun outranges every fort.']}},
 {id:'k4',n:'The Far Shore',intro:'A new war, and the enemy holds the far side of the sea. Somewhere over that grey water is a beach with your name on it. Build the fleet, win the sky, and put the army ashore.',
  goal:'Defeat the enemy across the sea. Build a harbour, warships and landing ships; carriers bring your aircraft with you.',outro:'The beachhead holds, the harbour falls, and the road inland lies open.',
  o:{map:'islands',size:'s',rivals:1,diff:1,peace:4,res:'high',vmode:'conquest',startAge:8,deep:1},setup(){const p=P[0];p.res.wood+=600;p.res.gold+=400},
  tick(){return ['<b>Ch. 4 · The Far Shore</b>','Defeat the enemy across the sea. Select land units and tap a landing ship to board; select the ship and tap a shore to land.']}},
 {id:'k5',n:'The Last Offensive',intro:'The enemy has one alliance left and it stands between you and peace. Your oldest ally marches at your side, jets fly overhead, and the veterans who have followed you since the first railway are still in the line.',
  goal:'Defeat both enemy powers. Your ally fights with you.',outro:'The last enemy flag comes down. A century that began with a steam whistle ends in silence, and in peace.',
  o:{map:'highlands',size:'m',rivals:2,allies:1,diff:2,peace:5,res:'high',vmode:'conquest',startAge:9},setup(){},
  tick(){return ['<b>Ch. 5 · The Last Offensive</b>','Defeat both enemy powers.']}}];
CAMP2.forEach((c,ci)=>{const ch=c,s0=c.setup;c.setup=function(){s0.call(c);setPiece(c.id);guardArrive(ci)};MISS.push({id:c.id,camp:1,n:c.n,d:c.goal,start(){startChapter(ch)},tick(){const m=S.mission;const r=ch.tick(m);if(r==='win'){missionWin(ch.outro);return true}if(typeof r==='string'){endGame(false,r);return true}objBar(r[0],r[1]);return false}})});
const CAMPS=[{n:'The Crown of Ashford',sub:'A five-chapter medieval story.',c:CAMP},{n:'The Iron Century',sub:'Five chapters from the first railways to the jet age. Your best veterans, the Old Guard, follow you from chapter to chapter.',c:CAMP2}];
let campTab=0;
function showCampaign(k){if(typeof k==='number')campTab=k;const C=CAMPS[campTab];let open=true;$('#campScr h2').textContent=C.n;$('#campScr .sub').textContent=C.sub+' Uses the civilization, colour and roofs you picked.';
 const tabs=`<div class="seg" style="margin-bottom:8px">${CAMPS.map((x,i)=>`<button data-ct="${i}" class="${i===campTab?'on':''}">${x.n}</button>`).join('')}</div>`;
 const guard=campTab===1&&GUARD&&GUARD.list&&GUARD.list.length?`<div class="ach got"><b>🎖 The Old Guard</b><span>${GUARD.list.map(g=>(g.r>=3?'★ ':'')+g.vn+' ('+(U[g.t]?U[g.t].n:g.t)+', '+g.k+' kills)').join(' · ')}</span></div>`:'';
 $('#campList').innerHTML=tabs+C.c.map((c,i)=>{const done=missDone[c.id],av=open;open=open&&!!done;return `<div class="ach ${done?'got':''}" style="${av?'':'opacity:.45'}"><b>${done?'✅':av?'⚔':'🔒'} Chapter ${i+1}: ${c.n} ${starTxt(c.id)}</b><span>${av?c.goal:'Finish the chapter before to unlock.'}</span>${av?`<button class="big" data-ch="${i}" style="margin-top:6px">${done?'Play again':'Play'}</button>`:''}</div>`}).join('')+guard;
 $('#campList').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>startChapter(C.c[+b.dataset.ch]));$('#campList').querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>showCampaign(+b.dataset.ct));$('#campScr').hidden=false}
$('#campBtn').onclick=()=>showCampaign();
/* ---------- stars, medals and the honour roll on the end-of-game report ---------- */
let STARS={};try{STARS=JSON.parse(localStorage.getItem('boc-stars')||'{}')}catch(e){}
// par times in minutes for the second star; missions with a clock use 70% of it
const PAR={c3:18,c4:25,c5:35,k3:22,k4:30,k5:40};
const starTxt=id=>{const s=STARS[id];return s?`<span style="color:#f2cf6a;letter-spacing:1px">${'★'.repeat(s.s)}${'☆'.repeat(3-s.s)}</span>`:(missDone[id]?'<span style="color:#f2cf6a">★☆☆</span>':'')};
const starTotal=()=>Object.values(STARS).reduce((a,s)=>a+(s.s||0),0);
function starScore(){const m=S.mission,p=P[0],held=m.id==='k2'||m.id==='hold';/* missions where you must last the whole time cannot be won early */const par=PAR[m.id]?PAR[m.id]*60:m.end?m.end*.7:20*60,quick=held?p.st.lost<=20:S.t<=par,cap=m.n0?Math.max(2,Math.floor(m.n0/3)):(held?10:12),few=p.st.lost<=cap;
 return {s:1+(quick?1:0)+(few?1:0),rows:[['Victory',true],[held?'Lost 20 units or fewer':'Finished within '+Math.round(par/60)+' minutes',quick],['Lost '+cap+' units or fewer',few]]}}
function medals(win){const p=P[0],st=p.st,out=[],t=S.t/60,add=(ic,n,d)=>out.push([ic,n,d]);
 if(win&&t<15)add('⚡','Lightning War','Won in under 15 minutes');if(t>=60)add('⏳','The Long War','Fought for more than an hour');
 if(st.kills>=20&&st.kills>=3*Math.max(1,st.lost))add('🛡','Iron Discipline','Three enemies fell for every soldier lost');if(win&&st.lost<5)add('🕊','Scarcely a Scratch','Won with fewer than five losses');
 if(st.razed>=20)add('🔥','Conqueror','Razed '+st.razed+' buildings');if((st.captured||0)>=3)add('🏳','Captor','Captured '+st.captured+' buildings');
 if(P.every(q=>q.i===0||Math.floor(q.st.gath)<=Math.floor(st.gath))&&P.length>1&&st.gath>3000)add('🌾','Richest Realm','Gathered the most of anyone');
 if((st.rail||0)>=1000)add('🚂','Railway Baron','Earned '+Math.round(st.rail)+' gold by train');if(p.phase>=9)add('🚀','Modern Power','Reached the Modern age');
 const ch=units.filter(u=>u.o===0&&!u.dead&&(u.rank||0)>=3).length;if(ch>=3)add('🎖','Old Guard',ch+' top-rank veterans still standing');return out}
function honourRoll(){return units.filter(u=>u.o===0&&!u.dead&&u.vn&&(u.kills||0)>0).sort((a,b)=>(b.kills||0)-(a.kills||0)).slice(0,5)}
function reportHook(win){replayHook();let box=$('#endRep');if(!box){box=document.createElement('div');box.id='endRep';const st=$('#endStats');st.parentNode.insertBefore(box,$('#chartTabs'))}let h='';if(!S||S.spectate||S.editor){box.innerHTML='';return}
 if(win&&S.mission&&MISS.some(m=>m.id===S.mission.id)){const sc=starScore(),old=STARS[S.mission.id];if(!old||sc.s>old.s||(sc.s===old.s&&S.t<old.t)){STARS[S.mission.id]={s:Math.max(sc.s,old?old.s:0),t:Math.floor(S.t)};try{localStorage.setItem('boc-stars',JSON.stringify(STARS))}catch(e){}}
  h+=`<div style="text-align:center;font-size:30px;color:#f2cf6a;letter-spacing:6px;margin:2px 0">${'★'.repeat(sc.s)}<span style="opacity:.35">${'★'.repeat(3-sc.s)}</span></div><div class="sub" style="text-align:center">${sc.rows.map(r=>(r[1]?'✅ ':'▫️ ')+r[0]).join(' &nbsp; ')}</div>`;
  const ci=typeof CAMP2!=='undefined'?CAMP2.findIndex(c=>c.id===S.mission.id):-1;if(ci>=0){const g=guardSave(ci);if(g.length)h+=`<div class="sub" style="text-align:center;margin-top:4px">🎖 <b>The Old Guard</b> marches on to the next chapter: ${g.map(x=>x.vn).join(', ')}</div>`}}
 const md=medals(win);if(md.length)h+=`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0">${md.map(m=>`<div style="border:1.5px solid var(--edge);border-radius:9px;padding:5px 9px;background:#0004;text-align:center;min-width:104px"><div style="font-size:20px">${m[0]}</div><b style="color:var(--gold);font-size:13px">${m[1]}</b><div style="font-size:11px;color:var(--dim)">${m[2]}</div></div>`).join('')}</div>`;
 const hr=honourRoll();if(hr.length)h+=`<div class="sub" style="margin:4px 0 8px"><b style="color:var(--gold)">Honour roll</b> · ${hr.map(u=>`${vetName(u)} (${ud(u).n}, ${u.kills} kill${u.kills===1?'':'s'})`).join(' · ')}</div>`;
 box.innerHTML=h}
// marks on the timeline where you reached each new age
function chartAges(g,w,h,H0,n){if(!H0[0]||!H0[0][0]||H0[0][0][4]==null)return;let last=H0[0][0][4];g.save();g.font='700 10px Alegreya Sans,sans-serif';g.textAlign='center';for(let i=1;i<n;i++){const ph=H0[i][0]?H0[i][0][4]:last;if(ph>last){const x=6+(w-12)*i/(n-1);g.strokeStyle='#f2cf6a88';g.setLineDash([3,3]);g.beginPath();g.moveTo(x,16);g.lineTo(x,h-8);g.stroke();g.setLineDash([]);g.fillStyle='#f2cf6a';g.fillText(PHASE[ph]||'',clamp(x,30,w-30),26+(ph%2)*11);last=ph}}g.restore()}
/* ---------- v101: AI bridges and railway guns, train raiding, searchlights, rocket launch, campaign set pieces ---------- */
// The computer bridges a narrow water gap that lies between its town and its enemy.
function aiBridge(p,ai,home,my){if(ai.t%60!==41||p.phase<1||ai.diff<1||ai.saving||(ai.brN||0)>=2||(ai.brT||0)>S.t)return;const o=p.i;let foe=null,fd=1e9;for(const b of blds){if(!isEnemy(o,b.o)||b.o<0||(b.type!=='tc'&&b.type!=='castle'))continue;const d=Math.hypot(b.x-home.x,b.y-home.y);if(d<fd){fd=d;foe=b}}if(!foe)return;
 const hi=isleAt(home.x+1,home.y+1),fi=isleAt(foe.x+1,foe.y+1);if(hi===fi||hi<0||fi<0)return;const m=isleMap();let best=null,bs=1e9;const lx=foe.x-home.x,ly=foe.y-home.y,ll=Math.hypot(lx,ly)||1;
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(m[i]!==hi||block[i])continue;for(let k=0;k<4;k++){let n=0,xx=x+DX[k],yy=y+DY[k];while(n<9&&xx>1&&yy>1&&xx<W-2&&yy<H-2&&ter[yy*W+xx]===1&&!occ[yy*W+xx]){n++;xx+=DX[k];yy+=DY[k]}
   if(n<1||n>8||xx<=1||yy<=1||xx>=W-2||yy>=H-2)continue;const j=yy*W+xx;if(m[j]<0||m[j]===hi||ter[j]===4||block[j])continue;/* prefer short spans near the straight road to the enemy, and ones that land on the enemy's shore */const off=Math.abs((x-home.x)*ly-(y-home.y)*lx)/ll,sc=n*6+off*.6+(m[j]===fi?0:25)+Math.hypot(x-home.x,y-home.y)*.15;if(sc<bs){bs=sc;best={x,y,k,n}}}}
 if(!best){ai.brT=S.t+240;return}const ws=my.filter(u=>ud(u).tag==='vil'&&!u.gar&&(!u.task||u.task.k==='gather'));if(!ws.length)return;const ids=[];
 for(let s=1;s<=best.n;s++){const x=best.x+DX[best.k]*s,y=best.y+DY[best.k]*s;if(!canPlace('road',x,y,o,0)||!afford(p,B.road.cost))break;pay(p,B.road.cost);ids.push(mkBld('road',o,x,y,false).id)}
 if(ids.length<best.n){/* could not finish the span: clear what was laid and try elsewhere later */for(const id of ids){const b=ents.get(id);if(b)kill(b,null,true)}ai.brT=S.t+180;return}
 ws.sort((a,b)=>Math.hypot(a.x-best.x,a.y-best.y)-Math.hypot(b.x-best.x,b.y-best.y));const v=ws[0];v.task={k:'build',id:ids[0],q:ids.slice(1),prev:v.task&&v.task.k!=='build'?v.task:null};v.path=null;ai.brN=(ai.brN||0)+1;ai.brT=S.t+300}
// one railway gun on Hard and Hardest, rolled toward the nearest enemy building
function aiRailGun(p,ai,st){const o=p.i;if(p.phase<7||ai.diff<2)return;const guns=units.filter(u=>u.o===o&&u.type==='railgun');
 for(const u of guns){const r=u.rt;if(!r||r.s<r.route.length-1||(u.aiT||0)>S.t)continue;u.aiT=S.t+45;let best=null,bd=1e9;for(const b of blds){if(!isEnemy(o,b.o)||b.o<0||B[b.type].flat||B[b.type].wall)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}if(best&&bd>uRng(u)-2)u.task={k:'move',x:best.x+best.w/2,y:best.y+best.h/2}}
 if(!guns.length&&!ai.saving&&p.popCap-p.pop>3&&!st.queue.length&&units.some(u=>u.o===o&&u.type==='atrain')&&unitOk(p,'railgun',st)){const c=costOf(p,U.railgun.cost,'u','railgun');if(afford(p,c)&&p.res.gold>c.gold+400){pay(p,c);st.queue.push({u:'railgun',p:0})}}}
// wreck an enemy goods train and its cargo is yours
function trainLoot(u,by){if(!P[by]||!isEnemy(by,u.o)||(u.rt&&u.rt.troop))return;const g=Math.min(320,80+20*((u.rt&&u.rt.runs)||0));P[by].res.gold+=g;if(P[by].st)P[by].st.loot=(P[by].st.loot||0)+g;fx.push({k:'gold',x:u.x,y:u.y,t:0,life:1.6,v:g});if(by===0)toast(`Enemy goods train wrecked: ${g} gold of cargo is ours.`,'good',{x:u.x,y:u.y});else if(u.o===0)toast('We lost a goods train and its cargo. Guard the line!','bad',{x:u.x,y:u.y})}
/* ---- night: searchlights and headlights (drawn inside NIGHT's additive pass, screen coordinates) ---- */
const SLITE={tower:1,bunker:1,sam:1,radar:1,coastgun:1,outpost:1,airfield:1,station:1};
function NIGHTX(n){if(SETS.gfx<1)return;const t=performance.now()/1000,z=cam.z;ctx.save();ctx.globalAlpha=Math.min(1,n*1.2)*.5;
 const beam=(sx,sy,a,len,wid,col)=>{const gr=ctx.createLinearGradient(sx,sy,sx+Math.cos(a)*len,sy+Math.sin(a)*len*.5);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(255,255,220,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+Math.cos(a-wid)*len,sy+Math.sin(a-wid)*len*.5);ctx.lineTo(sx+Math.cos(a+wid)*len,sy+Math.sin(a+wid)*len*.5);ctx.closePath();ctx.fill()};
 for(const b of blds){if(!SLITE[b.type]||b.built<1||!P[b.o]||P[b.o].phase<7)continue;if(b.o!==0&&!vis[b.y*W+b.x])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,26),sx=(c[0]-cam.x)*z,sy=(c[1]-cam.y)*z;if(sx<-260||sy<-200||sx>VW+260||sy>VH+200)continue;beam(sx,sy,t*.45+b.id*1.7,210*z,.11,'rgba(255,255,225,.85)')}
 for(const u of units){if(u.gar||u.dead||u.air||!u.mv)continue;const d=U[u.type];if(d.ph<7||!(d.tag==='sie'||d.rail||u.type==='armcar'||(d.tag==='trd'&&P[u.o].phase>=7)))continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const c=PJ(u.x,u.y,8),sx=(c[0]-cam.x)*z,sy=(c[1]-cam.y)*z;if(sx<-80||sy<-80||sx>VW+80||sy>VH+80)continue;beam(sx,sy,u.face<0?Math.PI*.9:Math.PI*.1,70*z,.3,'rgba(255,240,190,.8)')}
 ctx.restore()}
/* ---- space race: countdown and lift-off before the victory ---- */
const LIFT=6;
function launchTick(){if(!S.wonderWin)return;for(const b of blds){if(b.type!=='wonder'||b.built<1||!P[b.o]||P[b.o].phase<8)continue;const el=S.t-b.wonderT,left=600-el,me=b.o===0,vz=me||vis[(b.y+2)*W+b.x+2];
  for(const [f,txt] of [[.25,'The rocket stages are being assembled.'],[.5,'Fuel trucks are filling the rocket.'],[.75,'The crew is aboard. Final checks have begun.']])if(el>=600*f&&(b.stg||0)<f){b.stg=f;if(me)toast(txt,'good',{x:b.x+2,y:b.y+2})}
  if(left<=10&&!b.cdn){b.cdn=1;if(me||vz){toast((me?'Our':'The '+P[b.o].civN)+' rocket: ten seconds to launch!',me?'good':'bad',{x:b.x+2,y:b.y+2});sfx('horn')}}
  if(left<=0&&vz&&S.tick%2===0)for(let k=0;k<2;k++)fx.push({k:k?'dust':'smoke',x:b.x+2.5+(Math.random()-.5)*2.4,y:b.y+2.5+(Math.random()-.5)*2.4,t:0,life:1.6,s:1.1})}}
const lifted=b=>b.type==='wonder'&&b.built>=1&&S.wonderWin&&P[b.o]&&P[b.o].phase>=8&&S.t-b.wonderT>=600;
const padC={};
// the wonder painting with the rocket gone, used once it has lifted off
function padSprite(b){if(typeof artOn!=='function'||!artOn()||eraOf(b.o)!=='e3')return null;if(padC[b.o])return padC[b.o];const [n,im]=artPick(['b_wonder_e3pad']);if(!n||!im)return null;const [n2,im2]=artPick(['e_rocket']);if(!n2||!im2)return null;const d=B.wonder,Wt=(d.w+d.h)*HW*(ART_BW.wonder||1.06),c=recolor(im,PCOL[b.o]!=null?PCOL[b.o]:null),sc=im.width/Wt,Ht=im.height/sc;c.sc=sc;c.ox=Wt/2-(d.w-d.h)*HW/2;c.oy=Ht-(d.w+d.h)*HH-Wt*.018;c.art=1;c.rk=recolor(im2,PCOL[b.o]!=null?PCOL[b.o]:null);return padC[b.o]=c}
function launchDraw(g,b,c,top){if(b.type!=='wonder'||b.built<1||!S.wonderWin||!P[b.o]||P[b.o].phase<8)return;const left=600-(S.t-b.wonderT);if(left>10)return;
 if(left>0){padSprite(b);g.save();g.font='900 34px Cinzel,serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(20,14,8,.9)';g.fillStyle='#ffd24a';const n=String(Math.ceil(left));g.strokeText(n,c[0],top-36);g.fillText(n,c[0],top-36);g.restore();return}
 const ps=padSprite(b);if(!ps)return;const e=-left,rise=e*e*e*1.3+e*e*5,p=PJ(b.x,b.y,0),w=ps.width/ps.sc,h=ps.height/ps.sc,X=p[0]-ps.ox,Y=p[1]-ps.oy,x=X+w*.487,y0=Y+h*.668,y=y0-rise,hh=h*380/634,ww=hh*ps.rk.width/ps.rk.height;g.save();
 const fl=24+Math.random()*12+e*5;g.globalCompositeOperation='lighter';const gr2=g.createRadialGradient(x,y+4,1,x,y+12,fl+12);gr2.addColorStop(0,'rgba(255,250,200,.95)');gr2.addColorStop(.4,'rgba(255,160,40,.75)');gr2.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr2;g.beginPath();g.ellipse(x,y+12,10,fl+12,0,0,7);g.fill();g.globalCompositeOperation='source-over';
 g.drawImage(ps.rk,x-ww/2,y-hh,ww,hh);
 /* exhaust rolling out over the pad */for(let k=0;k<14;k++){const a=k*2.4+b.id,gw=Math.min(1,e/1.2),r=(9+((k*37)%13))*gw*(1+e*.1),px=x+Math.cos(a)*(6+k*3.2)*gw*(1+e*.22),py=y0+4+Math.sin(a)*(3+k*1.2)*gw-((k*7)%9)*gw*(1+e*.3);g.globalAlpha=Math.max(0,.9-e*.06);g.fillStyle=k%3?'#ece7db':'#d2cbbb';g.beginPath();g.arc(px,py,r,0,7);g.fill()}
 /* smoke trail */g.globalAlpha=.55;for(let k=1;k<9;k++){const ty=y+18+k*(rise/9);if(ty>y0)break;g.fillStyle='#e6e1d6';g.beginPath();g.arc(x+Math.sin(k*1.9+e*2)*3,ty,5+k*1.1,0,7);g.fill()}g.restore()}
/* ---- set pieces for The Iron Century ---- */
// a prepared line in front of a town: mines, wire, trenches full of riflemen, bunkers and machine guns
function fortLine(o,tc,toward,dist,half){const cx=tc.x+2,cy=tc.y+2,dx=toward.x-cx,dy=toward.y-cy,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,px=-uy,py=ux,p=P[o],done={};let n=0;
 const put=(t,d0,s,fill)=>{if(!B[t])return null;let x=0,y=0,ok=false;/* slide a piece forward or back a little when the ground is taken */for(const dd of [0,1,-1,2,-2,3]){x=Math.round(cx+ux*(d0+dd)+px*s);y=Math.round(cy+uy*(d0+dd)+py*s);if(done[x+','+y]||x<2||y<2||x>=W-2||y>=H-2)continue;if(canPlace(t,x,y,o,0)){ok=true;break}}if(!ok)return null;done[x+','+y]=1;const b=mkBld(t,o,x,y,true);b.hp=bMaxHp(b);n++;if(fill)for(let k=0;k<fill;k++){const u=mkUnit(eraType(p,k%3===2?'mgun':'rifleman'),o,x+.5,y+.5);u.hp=uMaxHp(u);u.gar=b.id;b.gar.push(u.id)}return b};
 for(let s=-half;s<=half;s++){if(Math.abs(s)%5===2)put('bunker',dist,s);else if(Math.abs(s)%2===0)put('trench',dist,s,3);put('wire',dist+2,s);if(p.phase>=8&&Math.abs(s)%3===1)put('minefield',dist+4,s)}
 for(const s of [-half+2,0,half-2]){const sp=spotsNear({x:cx+ux*(dist-2)+px*s,y:cy+uy*(dist-2)+py*s},2,0);for(const q of sp.slice(0,1)){const u=mkUnit(eraType(p,'artillery'),o,q.x,q.y);u.hp=uMaxHp(u);u.stance='def';u.home={x:q.x,y:q.y}}}
 roadDirty=true;calcPop(p);return n}
function giveUnits(o,list,at,nav){const sp=nav?seaSpots(at,list.length+4):spotsNear(at,list.length+4,0);const out=[];list.forEach((t,k)=>{if(!U[t])return;const q=sp[k%Math.max(1,sp.length)];if(!q)return;const u=mkUnit(t,o,q.x,q.y);u.hp=uMaxHp(u);out.push(u)});calcPop(P[o]);return out}
function setPiece(id){const me=blds.find(b=>b.o===0&&b.type==='tc');if(!me)return;const foes=P.filter(q=>q.i&&isEnemy(0,q.i)).map(q=>blds.find(b=>b.o===q.i&&b.type==='tc')).filter(Boolean);
 if(id==='k3'){for(const f of foes)fortLine(f.o,f,{x:me.x+2,y:me.y+2},11,9);toast('Scouts report a trench line with wire and bunkers in front of the enemy town.','bad')}
 else if(id==='k4'){for(const f of foes){const sh=shoreNear(f.x+2,f.y+2,26);if(sh){/* guns and wire on the landing beach nearest their town */let g=null;for(let r=1;r<8&&!g;r++)for(let dy=-r;dy<=r&&!g;dy++)for(let dx=-r;dx<=r&&!g;dx++){const x=Math.floor(sh.x)+dx,y=Math.floor(sh.y)+dy;if(canPlace('coastgun',x,y,f.o,0))g=[x,y]}if(g){const b=mkBld('coastgun',f.o,g[0],g[1],true);b.hp=bMaxHp(b)}}fortLine(f.o,f,{x:me.x+2,y:me.y+2},8,6)}
  const w=openShore(me.x+2,me.y+2,36);if(w){giveUnits(0,['cog','cog','destroyer','torpboat','torpboat'].map(t=>U[t]&&U[t].ph<=P[0].phase?t:'dreadnought'),w,1)}giveUnits(0,['tank','tank','engineer','engineer'].map(t=>eraType(P[0],t)),{x:me.x+2,y:me.y+6},0);toast('A fleet and two landing ships wait at your shore. The enemy beach is defended by a coastal battery.','good')}
 else if(id==='k5'){for(const f of foes)fortLine(f.o,f,{x:me.x+2,y:me.y+2},12,8);giveUnits(0,['mbt','mbt','mbt','ifv','ifv','engineer','engineer'].map(t=>U[t]?t:eraType(P[0],'tank')),{x:me.x+2,y:me.y+6},0);toast('Both enemy capitals lie behind prepared lines. Your armoured spearhead is ready.','good')}}
/* ---------- v102: Last Stand, historical battles, strategic missiles, battle replay, leaders, ally requests, tech chart, firing effects ---------- */
/* ===== Last Stand: endless waves that climb through the ages ===== */
let STANDB=[];try{STANDB=JSON.parse(localStorage.getItem('boc-stand')||'[]')}catch(e){}
const STAND_NO={engineer:1,sniper:1,commando:1,stower:1,atrain:1,railgun:1,aagun:1};
function standPool(age){const out=[],lo=age<=3?0:age-2;for(const k of Object.keys(U)){const d=U[k];if(d.uu||d.hero||d.air||d.rail||STAND_NO[k])continue;if(d.tag!=='inf'&&d.tag!=='arc'&&d.tag!=='cav'&&d.tag!=='sie')continue;if(d.ph>age||d.ph<lo)continue;if((k==='ram'||k==='treb'||k==='mangonel'||k==='bombard')&&age>5)continue;out.push(k)}return out}
function standWave(m,tc){const c=ec(tc),age=P[1].phase;let sx=0,sy=0,bd=-1;for(let k=0;k<14;k++){const a=Math.random()*6.283,x=clamp(Math.round(c.x+Math.cos(a)*W*.44),2,W-3),y=clamp(Math.round(c.y+Math.sin(a)*W*.44),2,H-3),d=Math.hypot(x-c.x,y-c.y);if(passXY(x,y,1,0)&&d>bd){bd=d;sx=x;sy=y}}
 const pool=standPool(age),soft=pool.filter(k=>U[k].tag!=='sie'),hard=pool.filter(k=>U[k].tag==='sie'),n=Math.min(90,5+Math.round(m.wave*2.2)+(m.wave>27?(m.wave-27)*3:0)),sp=spotsNear({x:sx+.5,y:sy+.5},n,0);
 for(let k=0;k<n;k++){const q=sp[k]||{x:sx+.5,y:sy+.5},sie=hard.length&&m.wave>=4&&k%5===4,list=sie?hard:soft.length?soft:pool,u=mkUnit(list[(k+m.wave)%list.length],1,q.x,q.y);if(!u)continue;u.hp=uMaxHp(u);u.task=sie&&U[u.type].ph<6?{k:'atk',id:tc.id}:{k:'amove',x:c.x,y:c.y}}
 toast(`Wave ${m.wave}: ${n} ${PHASE[age]} attackers are coming!`,'bad',{x:sx,y:sy});sfx('horn')}
function standEnd(m){const p=P[0],rec={w:m.wave,age:p.phase,t:Math.round(S.t),civ:CIVS[p.civ].n,k:p.st.kills},best=STANDB[0]?STANDB[0].w:0;STANDB.push(rec);STANDB.sort((a,b)=>b.w-a.w||a.t-b.t);STANDB=STANDB.slice(0,5);try{localStorage.setItem('boc-stand',JSON.stringify(STANDB))}catch(e){}
 const s=m.wave>=30?3:m.wave>=20?2:m.wave>=10?1:0;if(s&&(!STARS.stand||STARS.stand.s<s)){STARS.stand={s};try{localStorage.setItem('boc-stars',JSON.stringify(STARS))}catch(e){}}
 endGame(false,`The town fell on wave ${m.wave}, in the ${PHASE[p.phase]} Phase, after ${fmt(S.t)}. ${m.wave>best?'A new record!':'Your record is wave '+best+'.'}`);$('#endTitle').textContent='Last Stand: wave '+m.wave;if(m.wave>best)sfx('win')}
function standBest(){return STANDB.length?'<br><small>Best: '+STANDB.map(r=>`wave ${r.w} (${PHASE[r.age]}, ${r.civ})`).join(' · ')+'</small>':''}
/* ===== historical battles: fixed armies, no base ===== */
function hbClear(){for(const u of units.slice())kill(u,null,true);for(const b of blds.slice())kill(b,null,true);for(const p of P){p.ai=null;p.alive=true;for(const k of ['lost','kills','razed','trained'])if(p.st&&p.st[k]!=null)p.st[k]=0}roadDirty=true}
function hbArmy(o,list,at,opt){opt=opt||{};const flat=[];for(const [t,n] of list)for(let k=0;k<n;k++)flat.push(t);const sp=spotsNear(at,flat.length+6,opt.nav?1:0),out=[];flat.forEach((t,k)=>{const q=sp[k];if(!q||!U[t])return;const u=mkUnit(t,o,q.x,q.y);if(!u)return;u.hp=uMaxHp(u);if(opt.atk)u.hbA=1;if(opt.hold){u.stance='def';u.home={x:q.x,y:q.y}}out.push(u)});calcPop(P[o]);return out}
function hbLand(x,y){/* nearest open ground to a wanted spot */for(let r=0;r<30;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const X=Math.round(x)+dx,Y=Math.round(y)+dy;if(X<6||Y<6||X>=W-6||Y>=H-6)continue;let ok=true;for(let yy=-2;yy<=2&&ok;yy++)for(let xx=-2;xx<=2;xx++){const i=(Y+yy)*W+X+xx;if(ter[i]===1||ter[i]===4||block[i]||occ[i]){ok=false;break}}if(ok)return {x:X,y:Y}}return {x:Math.round(x),y:Math.round(y)}}
function hbSea(x,y){for(let r=0;r<40;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const X=Math.round(x)+dx,Y=Math.round(y)+dy;if(X<5||Y<5||X>=W-5||Y>=H-5)continue;let ok=true;for(let yy=-2;yy<=2&&ok;yy++)for(let xx=-2;xx<=2;xx++)if(ter[(Y+yy)*W+X+xx]!==1){ok=false;break}if(ok)return {x:X,y:Y}}return null}
function hbPlace(t,o,at){const d=B[t];for(let r=0;r<12;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=at.x+dx-(d.w>>1),y=at.y+dy-(d.h>>1);if(x<3||y<3||x+d.w>W-3||y+d.h>H-3)continue;let ok=true;for(let yy=0;yy<d.h&&ok;yy++)for(let xx=0;xx<d.w;xx++){const i=(y+yy)*W+x+xx;if(ter[i]===1||ter[i]===4||block[i]||occ[i]||resT[i]){ok=false;break}}if(ok){const b=mkBld(t,o,x,y,true);b.hp=bMaxHp(b);return b}}return null}
function hbGo(o,after){launch(Object.assign({civ:SETUP.civ,size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'low',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,wild:false},o),()=>{hbClear();after();for(const p of P)calcPop(p);if(S.mission)S.mission.n0=units.filter(u=>u.o===0).length;const mine=units.find(u=>u.o===0);if(mine)centerOn(mine.x,mine.y)})}
// shared win and loss: your army gone is defeat; the objective building or the whole enemy army gone is victory
function hbTick(title,winMsg){const m=S.mission,sea=m.sea,mineF=u=>u.o===0&&(sea?u.nav&&!u.air:isMil(u)),foeF=u=>u.o===1&&!u.gar&&(sea?u.nav&&!u.air:isMil(u)),mine=units.filter(mineF).length,foes=units.filter(foeF).length;
 if(!(m.aiT>S.t)){m.aiT=S.t+4;for(const u of units){if(u.o!==1||!u.hbA||u.task||u.gar)continue;let best=null,bd=1e9;for(const e of units){if(e.o!==0||e.gar||e.air)continue;if(!!e.nav!==!!u.nav)continue;const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<bd){bd=d;best=e}}if(best)u.task={k:'amove',x:best.x,y:best.y}}}
 if(!mine){endGame(false,sea?'Your fleet is sunk.':'Your army is destroyed.');return true}const who=sea?'ships':'soldiers';
 if(m.obj){const hq=ents.get(m.obj);if(!hq){missionWin(winMsg);return true}
  /* shelling the objective from out of reach brings the garrison out after the guns */
  if(m.hqHp!=null&&hq.hp<m.hqHp-1&&!(m.sallyT>S.t)){const guns=units.filter(u=>u.o===0&&!u.gar&&u.task&&u.task.id===hq.id&&rectDist(u.x,u.y,hq.x,hq.y,hq.w,hq.h)>4);if(guns.length){m.sallyT=S.t+6;const g=guns[0];const ds=units.filter(u=>u.o===1&&!u.gar&&!u.nav&&!u.air&&isMil(u)&&U[u.type].tag!=='sie'&&!(u.task&&u.task.k==='atk'&&!u.task.auto)).sort((p,q)=>Math.hypot(p.x-g.x,p.y-g.y)-Math.hypot(q.x-g.x,q.y-g.y)).slice(0,Math.max(6,guns.length*3));for(const u of ds){u.task={k:'amove',x:g.x,y:g.y};u.path=null}if(ds.length&&!m.sallied){m.sallied=1;toast(P[0].phase<5?'The garrison is coming out after your siege engines!':'The garrison is coming out after your guns!','bad',g)}}}
  if(m.hqHp!=null&&hq.hp<m.hqHp)hq.hp+=(m.hqHp-hq.hp)*.5; /* the objective is fortified: it takes half damage */
  m.hqHp=hq.hp}else if(!foes&&S.t>3){missionWin(winMsg);return true}
 objBar(`<b>${title}</b>`,`${m.goal} · your ${who} ${mine} · enemy ${foes}`);return true}
const HB=[
 {id:'b1',n:'The Breach (Castle age)',d:'No town, no reinforcements. A walled castle stands before you. Bring the rams and trebuchets up, break in and pull down the keep.',o:{map:'steppe',startAge:3},win:'The keep is rubble and the banner is yours.',
  set(){const e=hbLand(W*.68,H*.5),me=hbLand(W*.26,H*.5),cs=hbPlace('castle',1,e);if(cs){fortressWalls(cs);for(const t of [[-4,-3],[5,5]]){const q={x:cs.x+t[0],y:cs.y+t[1]};hbPlace('tower',1,q)}}
   hbArmy(1,[['pikeman',10],['xbow',9],['longsword',9],['knight',4]],{x:e.x+2,y:e.y+6},{hold:1});hbArmy(0,[['ram',4],['treb',4],['longsword',16],['xbow',14],['knight',8]],me);S.mission={id:'b1',obj:cs?cs.id:0,goal:'Destroy the castle keep',nosup:1}}},
 {id:'b2',n:'The Field of Lances (City age)',d:'Two armies on an open plain. The enemy has more knights than you have pikes. Choose your ground, protect your archers and break them.',o:{map:'steppe',startAge:2},win:'The enemy host is broken and flees the field.',
  set(){const me=hbLand(W*.3,H*.5),e=hbLand(W*.7,H*.5);hbArmy(0,[['pikeman',18],['elitearcher',14],['knight',10],['longsword',10]],me);hbArmy(1,[['knight',13],['longsword',14],['xbow',10]],e,{atk:1});S.mission={id:'b2',goal:'Destroy the enemy army',nosup:1}}},
 {id:'b3',n:'Over the Top (Great War)',d:'The enemy headquarters lies behind wire, trenches and bunkers. You have infantry, guns, engineers and five of the new tanks. Shell the line first: if you shell the headquarters from afar its garrison comes out after your guns. Take it.',o:{map:'steppe',startAge:7},win:'The headquarters has fallen. The line is broken.',
  set(){const e=hbLand(W*.7,H*.5),me=hbLand(W*.24,H*.5),hq=hbPlace('tc',1,e);if(hq)fortLine(1,hq,{x:me.x,y:me.y},10,8);hbArmy(1,[['infantry',16],['mgun',5],['artillery',2]],{x:e.x+2,y:e.y+5},{hold:1});
   hbArmy(0,[['infantry',26],['mgun',6],['tank',5],['artillery',5],['howitzer',3],['engineer',3]].map(([t,n])=>[eraType(P[0],t),n]),me);S.mission={id:'b3',obj:hq?hq.id:0,goal:'Destroy the enemy headquarters',nosup:1}}},
 {id:'b4',n:'Battle of the Narrow Sea (World War)',d:'Two fleets meet in open water. You have a carrier with its aircraft, two battleships, torpedo boats and a submarine. Sink every enemy ship.',o:{map:'islands',startAge:8},win:'The enemy fleet is at the bottom of the sea.',
  set(){const a=hbSea(W*.3,H*.5)||hbSea(W*.5,H*.5),b=hbSea(W*.7,H*.5)||a;hbArmy(0,[['carrier',1],['dreadnought',2],['torpboat',4],['submarine',1]],a,{nav:1});hbArmy(0,[['fighter',3],['bomber',2]],a,{nav:1});
   hbArmy(1,[['dreadnought',2],['torpboat',6],['submarine',2],['ironclad',3]],b,{nav:1,atk:1});S.mission={id:'b4',goal:'Sink the enemy fleet',nosup:1,sea:1}}},
 {id:'b5',n:'Armoured Thrust (Modern)',d:'A fast column of tanks, carriers, rocket launchers and helicopters against a dug-in command post with its own armour. Hit hard and keep moving.',o:{map:'steppe',startAge:9},win:'The command post is destroyed. The road is open.',
  set(){const e=hbLand(W*.72,H*.5),me=hbLand(W*.22,H*.5),hq=hbPlace('tc',1,e);if(hq){fortLine(1,hq,{x:me.x,y:me.y},11,7);hbPlace('sam',1,{x:hq.x-4,y:hq.y+5})}hbArmy(1,[['mbt',8],['bazooka',10],['marine',10],['rocket',2]],{x:e.x+2,y:e.y+6},{hold:1});
   hbArmy(0,[['mbt',10],['ifv',6],['rocket',3],['marine',14],['engineer',2]],me);hbArmy(0,[['heli',4]],me);S.mission={id:'b5',obj:hq?hq.id:0,goal:'Destroy the command post',nosup:1}}}];
for(const h of HB){PAR[h.id]=h.id==='b2'||h.id==='b4'?4:6;MISS.push({id:h.id,grp:'hb',n:h.n,d:h.d,start(){hbGo(h.o,h.set)},tick(){return hbTick(h.n.replace(/ \(.*/,''),h.win)}})}
MISS.push({id:'stand',grp:'stand',n:'Last Stand',get d(){return 'One walled town against endless waves. Every third wave the world moves on an age, for you and for them: spears become muskets, muskets become tanks. There is no winning, only how long you last.'+standBest()},
 start(){launch({civ:SETUP.civ,map:'highlands',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{const foe=P[1];foe.ai=null;for(const u of units.slice())if(u.o===1)kill(u,null,true);for(const b of blds.slice())if(b.o===1)kill(b,null,true);foe.alive=true;
   const p=P[0];for(const q of [p,foe]){q.phase=1;recomputeMods(q)}const tc=blds.find(b=>b.o===0&&b.type==='tc');fortressWalls(tc);for(let k=0;k<12;k++){const q=freeAround(tc);mkUnit(k<6?'archer':'spear',0,q.x,q.y)}calcPop(p);S.mission={id:'stand',wave:0,next:75,tc:tc.id,nosup:1}})},
 tick(){const m=S.mission,tc=ents.get(m.tc);if(!tc){standEnd(m);return true}
  if(S.t>=m.next){m.wave++;m.next=S.t+Math.max(45,72-m.wave);if(m.wave>1&&m.wave%3===1){for(const q of [P[1],P[0]])if(q.phase<9){const id=PHASE_UP[q.phase];if(!q.techs.includes(id))q.techs.push(id);applyTech(q,id)}for(const r of R4)P[0].res[r]+=250;toast('A new age: 250 of every resource arrives from the provinces.','good')}standWave(m,tc)}
  objBar(`<b>Last Stand</b> · wave ${m.wave} · ${PHASE[P[0].phase]}`,`Next wave in ${fmt(Math.max(0,m.next-S.t))}${(m.wave+1)%3===1&&P[0].phase<9&&m.wave>0?' · it brings a new age':''}`);return true}});
// the missions screen in three groups
showMissions=function(){const card=m=>`<div class="ach ${missDone[m.id]||STARS[m.id]?'got':''}"><b>${missDone[m.id]?'✅':'⚔'} ${m.n} ${starTxt(m.id)}</b><span>${m.d}</span><button class="big" data-mi="${m.id}" style="margin-top:6px">Play</button></div>`,L=MISS.filter(m=>!m.camp);
 $('#missList').innerHTML='<h3>Last Stand</h3>'+L.filter(m=>m.grp==='stand').map(card).join('')+'<h3>Battles <small>(fixed armies, no town)</small></h3>'+L.filter(m=>m.grp==='hb').map(card).join('')+'<h3>Missions</h3>'+L.filter(m=>!m.grp).map(card).join('');$('#missScr').hidden=false;
 $('#missList').querySelectorAll('[data-mi]').forEach(b=>b.onclick=()=>MISS.find(m=>m.id===b.dataset.mi).start())};$('#missBtn').onclick=showMissions;
/* ===== strategic missiles ===== */
const MSL={cost:{gold:400},cd:150,rad:3.4,bd:2600,ud:420,sam:10,hitP:.55};
let missAim=0;
function siloPanel(b){if(b.built<1)return ['',''];const left=Math.max(0,Math.ceil((b.mT||0)-S.t)),ok=!left&&afford(P[0],MSL.cost);
 return [btn('msl','b_silo',missAim===b.id?'Tap a target…':left?'Reloading '+left+' s':'Launch missile',left?null:MSL.cost,ok||missAim===b.id,missAim===b.id?'on':'')+`<div class="hint">A long-range strike on any spot you have seen. It takes several seconds to arrive, and an enemy Missile Battery near the target may shoot it down.</div>`,'ms'+left+':'+ok+':'+missAim]}
function mslAct(b){if(missAim===b.id){missAim=0;return}if((b.mT||0)>S.t){toast('The silo is still reloading.','bad');return}if(!afford(P[0],MSL.cost)){toast('A missile costs '+costStr(MSL.cost).replace(/<[^>]+>/g,'')+'.','bad');return}missAim=b.id;toast('Tap the target for the missile. Tap the button again to cancel.','good')}
function mslFire(b,x,y){const p=P[b.o];if(!p||(b.mT||0)>S.t||!afford(p,MSL.cost))return false;if(jammed(x,y,b.o)){if(b.o===0)toast('Jammed! An enemy radio jammer is covering that ground: the missile cannot lock on.','bad',{x,y});b.mT=S.t+10;return false}pay(p,MSL.cost);b.mT=S.t+MSL.cd;const x0=b.x+b.w/2,y0=b.y+b.h/2,d=Math.hypot(x-x0,y-y0);(S.msl=S.msl||[]).push({o:b.o,x0,y0,x,y,t0:S.t,dur:5+d*.07});sfx('rocket',x0,y0);fx.push({k:'smoke',x:x0,y:y0,t:0,life:2,s:1.6});
 if(b.o===0)toast('Missile away.','good');else if(P[0]&&isEnemy(0,b.o)&&P[0].alive!==false){let near=false;for(const q of blds)if(q.o===0&&rectDist(x,y,q.x,q.y,q.w,q.h)<9){near=true;break}if(near||blds.some(q=>q.o===0&&q.type==='radar'&&q.built>=1)){toast('Missile launch detected! It is heading for the marked spot.','bad',{x,y});sfx('horn')}}return true}
function mslTick(){const L=S.msl;if(!L||!L.length)return;for(let i=L.length-1;i>=0;i--){const m=L[i],k=(S.t-m.t0)/m.dur;
  if(!m.chk&&k>.72){m.chk=1;for(const b of blds){if(b.type!=='sam'||b.built<1||!isEnemy(m.o,b.o)||(b.icd||0)>S.t)continue;if(Math.hypot(b.x+1-m.x,b.y+1-m.y)>MSL.sam)continue;b.icd=S.t+25;if(Math.random()<MSL.hitP){const px=m.x0+(m.x-m.x0)*k,py=m.y0+(m.y-m.y0)*k;fx.push({k:'boom',x:px,y:py,t:0,life:.9,s:1.5,air:1});sfx('boom',px,py);if(b.o===0)toast('Our Missile Battery shot the missile down!','good',{x:m.x,y:m.y});else if(m.o===0)toast('The enemy shot our missile down.','bad');L.splice(i,1);m.dead=1;break}}if(m.dead)continue}
  if(k>=1){L.splice(i,1);for(const b of blds.slice()){if(b.o===m.o||(b.o>=0&&!isEnemy(m.o,b.o)))continue;const d=rectDist(m.x,m.y,b.x,b.y,b.w,b.h);if(d<MSL.rad)hit(b,MSL.bd*(1-d/MSL.rad*.6)*(B[b.type].wall?.4:1),m.o)}
   for(const u of units.slice()){if(u.gar||u.dead||u.air||u.o===m.o||(u.o>=0&&!isEnemy(m.o,u.o)))continue;const d=Math.hypot(u.x-m.x,u.y-m.y);if(d<MSL.rad)hit(u,MSL.ud*(1-d/MSL.rad*.6),m.o)}
   for(let j=0;j<5;j++)fx.push({k:'boom',x:m.x+(j?Math.cos(j*1.6)*1.4:0),y:m.y+(j?Math.sin(j*1.6)*1.4:0),t:0,life:1.1+j*.08,s:j?1.4:2.4});fx.push({k:'smoke',x:m.x,y:m.y,t:0,life:3,s:2.6});sfx('boom',m.x,m.y);if(typeof impact==='function')impact(m.x,m.y,1.6)}}}
function MSLDRAW(){const L=S&&S.msl;if(!L||!L.length)return;const im=typeof artImg==='function'?artImg('e_rocket'):null,rk=im&&im.width?im:null,t=performance.now()/1000,AL=150;
 for(const m of L){const k=clamp((S.t-m.t0)/m.dur,0,1),mine=m.o===0||!isEnemy(0,m.o),tv=mine||vis[(m.y|0)*W+(m.x|0)]||blds.some(q=>q.o===0&&q.type==='radar'&&q.built>=1);
  if(tv){const g=PJ(m.x,m.y,0),r=MSL.rad*HW*.9,pu=.6+.4*Math.sin(t*8);ctx.save();ctx.fillStyle=mine?`rgba(255,200,60,${.10+.08*pu})`:`rgba(255,50,30,${.14+.1*pu})`;ctx.beginPath();ctx.ellipse(g[0],g[1],r,r*.5,0,0,7);ctx.fill();ctx.lineWidth=4.5;ctx.strokeStyle='rgba(20,10,5,.55)';ctx.stroke();ctx.strokeStyle=mine?`rgba(255,225,100,${pu})`:`rgba(255,80,55,${pu})`;ctx.lineWidth=2.6;ctx.setLineDash([9,6]);ctx.beginPath();ctx.ellipse(g[0],g[1],r,r*.5,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(g[0]-7,g[1]);ctx.lineTo(g[0]+7,g[1]);ctx.moveTo(g[0],g[1]-4);ctx.lineTo(g[0],g[1]+4);ctx.stroke();ctx.restore()}
  const x=m.x0+(m.x-m.x0)*k,y=m.y0+(m.y-m.y0)*k;if(!mine&&!vis[(y|0)*W+(x|0)]&&!tv)continue;const alt=Math.sin(k*Math.PI)*AL,p=PJ(x,y,0),k2=Math.min(1,k+.02),q=PJ(m.x0+(m.x-m.x0)*k2,m.y0+(m.y-m.y0)*k2,0),ay=(q[1]-Math.sin(k2*Math.PI)*AL)-(p[1]-alt),ax=q[0]-p[0],ang=Math.atan2(ay,ax)+Math.PI/2;
  for(let j=2;j<14;j++){const kk=k-j*.011;if(kk<0)break;const tp=PJ(m.x0+(m.x-m.x0)*kk,m.y0+(m.y-m.y0)*kk,0);ctx.fillStyle=`rgba(232,228,218,${.55*(1-j/14)})`;ctx.beginPath();ctx.arc(tp[0],tp[1]-Math.sin(kk*Math.PI)*AL,3+j*1.1,0,7);ctx.fill()}
  ctx.save();ctx.translate(p[0],p[1]-alt);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';const fl=16+Math.random()*8,gr=ctx.createRadialGradient(0,36,1,0,40,fl);gr.addColorStop(0,'rgba(255,250,200,.95)');gr.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(0,42,6,fl,0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';
  if(rk)ctx.drawImage(rk,-5.5,-36,11,71);else{ctx.fillStyle='#e8e8e8';ctx.fillRect(-2,-14,4,26);ctx.beginPath();ctx.moveTo(-2,-14);ctx.lineTo(0,-20);ctx.lineTo(2,-14);ctx.fill()}ctx.restore();}}
function aiMissile(p,ai){if(ai.t%20!==9||p.phase<9||peace())return;const R=p.res;for(const b of blds){if(b.o!==p.i||b.type!=='silo'||b.built<1||(b.mT||0)>S.t)continue;if(R.gold<MSL.cost.gold+500)return;let best=null,bs=0;for(const q of blds){if(!isEnemy(p.i,q.o)||q.o<0||q.built<1||B[q.type].wall||B[q.type].flat)continue;if(truceOn(p.i,q.o))continue;let s=q.type==='wonder'?9:q.type==='silo'?7:q.type==='castle'||q.type==='factory'||q.type==='airfield'?5:q.type==='tc'?4:B[q.type].train?3:1;for(const z of blds)if(z!==q&&z.o===q.o&&Math.abs(z.x-q.x)<4&&Math.abs(z.y-q.y)<4&&!B[z.type].wall)s+=.6;s+=Math.random();if(s>bs){bs=s;best=q}}if(best){mslFire(b,best.x+best.w/2,best.y+best.h/2);return}}}
/* ===== battle replay ===== */
let REPLAY=null,rpRaf=0;
function replayTick(){if(!S||S.editor||S.tut)return;if(!REPLAY||REPLAY.S!==S)REPLAY={S,f:[],gap:6,last:-99};const R=REPLAY;if(S.t-R.last<R.gap)return;R.last=S.t;const us=[],bs=[];for(const u of units){if(u.gar||u.dead)continue;us.push(clamp(u.x|0,0,255),clamp(u.y|0,0,255),(u.o<0?15:u.o)|(isMil(u)?16:0)|(u.air?32:0))}for(const b of blds){const d=B[b.type];if(d.flat||d.wall||b.o<0)continue;bs.push(b.x,b.y,b.o|(b.w<<4))}
 R.f.push({t:S.t,u:Uint8Array.from(us),b:Uint8Array.from(bs),ph:P.map(p=>p.phase)});if(R.f.length>700){R.f=R.f.filter((f,i)=>i%2===0);R.gap*=2}}
function replayMap(){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H),d=im.data;for(let i=0;i<N;i++){const o=i*4,t=resT[i],c=ter[i]===1?[44,92,150]:ter[i]===4?[122,112,104]:t===1?[38,82,34]:(S.biome==='desert'?[188,164,108]:S.biome==='snow'?[214,220,228]:[96,132,58]);d[o]=c[0]*.8;d[o+1]=c[1]*.8;d[o+2]=c[2]*.8;d[o+3]=255}g.putImageData(im,0,0);return cv}
function showReplay(){const R=REPLAY;if(!R||R.S!==S||R.f.length<3)return;const scr=$('#replayScr'),cv=$('#replayCv');scr.hidden=false;const dpr=Math.min(2,devicePixelRatio||1),cw=Math.min(innerWidth-24,560),ch=Math.max(120,Math.min(innerHeight-200,cw*.56));cv.style.width=cw+'px';cv.style.height=ch+'px';cv.width=cw*dpr;cv.height=ch*dpr;const g=cv.getContext('2d'),map=replayMap(),n=R.f.length,DUR=Math.max(12,Math.min(40,n*.12));let k=0,play=true,last=performance.now();
 const sc=Math.min(cw/(W*1.42),ch/(H*.71));
 const draw=()=>{const f=R.f[clamp(Math.floor(k*(n-1)),0,n-1)];g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#0c0905';g.fillRect(0,0,cw,ch);g.save();g.translate(cw/2,ch/2);g.scale(1,.5);g.rotate(Math.PI/4);g.scale(sc,sc);g.translate(-W/2,-H/2);g.imageSmoothingEnabled=false;g.drawImage(map,0,0);
  /* territory glow, then buildings, then soldiers */g.globalAlpha=.16;for(let i=0;i<f.b.length;i+=3){const o=f.b[i+2]&15,w=f.b[i+2]>>4;g.fillStyle=PCOL[o]||'#888';g.beginPath();g.arc(f.b[i]+w/2,f.b[i+1]+w/2,5+w,0,7);g.fill()}g.globalAlpha=1;
  for(let i=0;i<f.b.length;i+=3){const o=f.b[i+2]&15,w=f.b[i+2]>>4;g.fillStyle=PCOL[o]||'#888';g.fillRect(f.b[i],f.b[i+1],w,w)}
  for(let i=0;i<f.u.length;i+=3){const v=f.u[i+2],o=v&15;if(o===15)continue;const mil=v&16;g.fillStyle=mil?'#fff':'rgba(0,0,0,.55)';g.fillRect(f.u[i]-.2,f.u[i+1]-.2,mil?1.9:1.4,mil?1.9:1.4);g.fillStyle=PCOL[o]||'#888';g.fillRect(f.u[i]+.1,f.u[i+1]+.1,mil?1.3:.8,mil?1.3:.8)}g.restore();
  $('#replayBar').style.width=(k*100)+'%';$('#replayLbl').textContent=fmt(f.t)+' · '+PHASE[f.ph[0]||0]+' Phase'};
 const loop=now=>{if(scr.hidden)return;const dt=Math.max(0,(now-last)/1000);last=now;if(play){k+=dt/DUR;if(k>=1){k=1;play=false;$('#replayPlay').textContent='↺ Again'}}draw();rpRaf=requestAnimationFrame(loop)};
 $('#replayPlay').textContent='⏸ Pause';$('#replayPlay').onclick=()=>{if(k>=1){k=0;play=true}else play=!play;$('#replayPlay').textContent=play?'⏸ Pause':'▶ Play'};$('#replayTrack').onclick=e=>{const r=$('#replayTrack').getBoundingClientRect();k=clamp((e.clientX-r.left)/r.width,0,1)};$('#replayClose').onclick=()=>{scr.hidden=true;cancelAnimationFrame(rpRaf)};cancelAnimationFrame(rpRaf);rpRaf=requestAnimationFrame(loop)}
function replayHook(){const b=$('#replayBtn');if(!b)return;b.hidden=!(REPLAY&&REPLAY.S===S&&REPLAY.f.length>=3);b.onclick=showReplay}
/* ===== leaders ===== */
function toastH(html,kind,at){const mark='\u2063'+Math.random();toast(mark,kind,at);const d=toastEl.lastChild;if(d&&d.textContent===mark){d.innerHTML=html;d.style.overflow='hidden'}}
const LEADERS={english:['Queen Aldith','Prime Minister Aldith'],french:['King Renaud','Marshal Renaud'],germans:['Emperor Konrad','Chancellor Konrad'],castilians:['Queen Jimena','President Jimena'],byzantines:['Empress Eudora','President Eudora'],saracens:['Sultan Tariq','President Tariq'],vikings:['Jarl Sigrun','Premier Sigrun'],celts:['High King Bran','Taoiseach Bran'],japanese:['Shogun Takeo','Admiral Takeo'],chinese:['Empress Lian','Chairwoman Lian'],mongols:['Khan Bolad','Marshal Bolad'],scots:['King Alasdair','First Minister Alasdair'],poles:['Prince Lech','Marshal Lech'],rus:['Grand Prince Yaromir','Premier Yaromir'],ottomans:['Sultan Emre','President Emre'],persians:['Shah Farhad','Premier Farhad'],koreans:['Queen Seon-a','President Seon-a'],malians:['Mansa Sekou','President Sekou'],ethiopians:['Empress Selam','President Selam']};
const PERS_D={balanced:'Adapts to what you do. Expect a bit of everything.',rusher:'Strikes early and often with small armies. Wall up and keep soldiers at home.',boomer:'Builds a big economy first, then comes with a huge army. Hit early, before it is ready.',turtle:'Sits behind walls and towers. Bring siege weapons, or win another way.'};
const TAUNT_P={rusher:{wave:['No walls will be finished before we arrive.','We do not wait. We are already on the road.','Count your soldiers. We have counted them too.'],greet:['I hope you build quickly. We will visit soon.']},boomer:{wave:['We have been saving for this day.','Our granaries are full and so are our barracks.','You should have come for us while we were small.'],greet:['Let us both grow rich. For now.']},turtle:{wave:['You forced us out from behind our walls. You will regret it.','Our walls stand. Do yours?','We come slowly, and we do not turn back.'],greet:['Our walls are high and our memory is long. Stay on your side.']},balanced:{wave:[],greet:['May the better realm win.']}};
const leaderEra=p=>p&&p.phase>=6?1:0;
function leaderName(p){const L=p&&LEADERS[p.civ];return L?L[leaderEra(p)]:(p?p.civN:'')}
function leaderSrc(p){const n='l_'+p.civ+(leaderEra(p)?'_e2':'');return typeof ARTS!=='undefined'&&ARTS.has(n)?'art/'+n+'.webp':typeof ARTS!=='undefined'&&ARTS.has('l_'+p.civ)?'art/l_'+p.civ+'.webp':''}
function leaderImg(p,sz){const s=leaderSrc(p);return s?`<img src="${s}" alt="" style="width:${sz||44}px;height:${sz||44}px;border-radius:8px;border:2px solid ${PCOL[p.i]};object-fit:cover;vertical-align:middle;margin-right:8px;float:left">`:''}
const persOf=p=>p&&p.ai&&AIPERS[p.ai.pers]?p.ai.pers:'balanced';
function leaderLine(p,kind){const l=(TAUNT_P[persOf(p)]||{})[kind];return l&&l.length&&Math.random()<.6?l[(Math.random()*l.length)|0]:null}
function leaderTick(){if(!S||S.mission||S.tut||S.spectate||S.sandbox||S.editor||S.ldrHi||S.t<4)return;S.ldrHi=1;for(const p of P){if(!p.i||!p.ai||p.alive===false||!LEADERS[p.civ])continue;const foe=isEnemy(0,p.i),l=TAUNT_P[persOf(p)].greet;toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b> of the ${p.civN} <small>(${foe?AIPERS[persOf(p)].n:'your ally'})</small><br>“${foe?l[0]:'We stand with you. Call on us.'}”`,'chat')}}
function leaderCard(p){return `<div style="overflow:hidden;margin:2px 0 4px">${leaderImg(p,52)}<b>${leaderName(p)}</b><br><small>${AIPERS[persOf(p)].n}. ${PERS_D[persOf(p)]}</small></div>`}
/* ===== allies ask for help ===== */
function allyAskTick(){if(!S||S.mission||S.tut||S.spectate||S.sandbox||peace()||!P[0]||P[0].alive===false)return;const me=P[0];
 for(const p of P){if(!p.i||!p.ai||p.alive===false||isEnemy(0,p.i)||!myTeam(p.i))continue;const ai=p.ai,tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)continue;
  if(ai.owe&&S.t>=ai.owe.t){const r=ai.owe.r;ai.owe=null;const give=Math.min(300,Math.floor(p.res[r]*.5));if(give>=50){p.res[r]-=give;me.res[r]+=give;toast(`${leaderName(p)} repays your kindness: ${give} ${r}.`,'good')}}
  if(ai.helpT&&S.t<ai.helpT){let n=0;for(const u of units)if(u.o===0&&isMil(u)&&!u.gar&&Math.hypot(u.x-tc.x-2,u.y-tc.y-2)<13)n++;if(n>=4){ai.helpT=0;const g=Math.min(250,Math.floor(p.res.gold*.5));if(g>0){p.res.gold-=g;me.res.gold+=g}toast(`${leaderName(p)}: “You came. We will not forget it.”${g>0?' They send '+g+' gold.':''}`,'good');ai.owe=ai.owe||{t:S.t+200,r:'food'}}}
  if((ai.askT||0)>S.t)continue;let foes=0;for(const u of units)if(isEnemy(p.i,u.o)&&u.o>=0&&isMil(u)&&!u.gar&&Math.hypot(u.x-tc.x-2,u.y-tc.y-2)<12)foes++;
  if(foes>=5){ai.askT=S.t+260;ai.helpT=S.t+110;toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b>: “Our town is under attack. Send soldiers if you can!”`,'bad',{x:tc.x+2,y:tc.y+2});sfx('horn');continue}
  if(ai.askT==null){ai.askT=S.t+300+Math.random()*200;continue}if(!$('#dipScr').hidden||!$('#mercScr').hidden)continue;
  const low=R4.slice().sort((a,b)=>p.res[a]-p.res[b])[0];if(p.res[low]<200&&me.res[low]>=600){ai.askT=S.t+480+Math.random()*240;
   dipAsk(p,`“We are short of ${low}. Can you spare 200? We will repay you when we can.”`,()=>{if(me.res[low]<200){toast('Not enough '+low+'.','bad');return}me.res[low]-=200;p.res[low]+=200;const back=R4.slice().sort((a,b)=>me.res[a]-me.res[b])[0];ai.owe={t:S.t+200,r:back};toast(`Sent 200 ${low} to ${leaderName(p)}.`,'good')},()=>{toast('You sent nothing.')},'Send 200 '+low,'Refuse');return}
  ai.askT=S.t+120}}
/* ===== tech chart: every age as a column ===== */
function treeChart(){const ck=running&&P[0]?P[0].civ:SETUP.civ,p=running?P[0]:null,civ=CIVS[ck];const ic=k=>ICON[k]?`<img src="${ICON[k]}" alt="" style="width:30px;height:30px;border-radius:6px;vertical-align:middle;margin-right:6px">`:'';
 const st=id=>!p?'':p.techs.includes(id)?' ✓':'';const cell=(k,n,sub,cls)=>`<div style="display:flex;align-items:center;margin:3px 0;padding:3px 4px;border-radius:7px;background:${cls==='uu'?'rgba(242,207,106,.18)':'rgba(255,255,255,.05)'}">${ic(k)}<span style="line-height:1.15"><b style="font-size:12.5px">${n}</b>${sub?`<br><small style="opacity:.75">${sub}</small>`:''}</span></div>`;
 const trainBy={};for(const k of Object.keys(B)){for(const t of (B[k].train||[])){const id=t==='UU'?civ.uu:t==='HERO'?civ.hero:t;if(U[id]&&!trainBy[id])trainBy[id]=B[k].n}}if(typeof ERA_TRAIN!=='undefined')for(const k of Object.keys(ERA_TRAIN))for(const row of ERA_TRAIN[k])for(const t of row[1]){const id=t==='UU'?civ.uu:t==='HERO'?civ.hero:t;if(U[id]&&B[k]&&!trainBy[id])trainBy[id]=B[k].n}
 const upFrom={};for(const k of Object.keys(TECH))if(TECH[k].upg)upFrom[TECH[k].upg.to]=TECH[k].upg.from;
 let h=`<p class="sub">${civ.n}: ${civ.bonus} Swipe sideways through the ages.${p?' You are in the '+PHASE[p.phase]+' Phase.':''}</p><div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;-webkit-overflow-scrolling:touch">`;
 for(let a=0;a<PHASE.length;a++){const bs=Object.keys(B).filter(k=>B[k].ph===a&&!B[k].hidden),us=Object.keys(U).filter(k=>U[k].ph===a&&trainBy[k]&&(!U[k].uu||k===civ.uu)&&(!U[k].hero||k===civ.hero)),ts=Object.keys(TECH).filter(k=>TECH[k].ph===a&&!TECH[k].up&&!TECH[k].upg);const cur=p&&p.phase===a;
  h+=`<div style="flex:0 0 190px;border:2px solid ${cur?'#f2cf6a':'rgba(255,255,255,.14)'};border-radius:10px;padding:6px 7px;background:rgba(0,0,0,.25);opacity:${p&&a>p.phase?.72:1}"><h3 style="margin:0 0 4px;text-align:center">${a+1}. ${PHASE[a]}</h3>`;
  if(bs.length)h+='<small style="color:#f2cf6a">Buildings</small>'+bs.map(k=>cell('b_'+k,B[k].n)).join('');
  if(us.length)h+='<small style="color:#f2cf6a">Units</small>'+us.map(k=>cell('u_'+k,U[k].n,(U[k].uu?'Unique · ':U[k].hero?'Hero · ':'')+trainBy[k]+(upFrom[k]&&U[upFrom[k]]?' · from '+U[upFrom[k]].n:''),U[k].uu||U[k].hero?'uu':'')).join('');
  if(ts.length)h+='<small style="color:#f2cf6a">Upgrades</small>'+ts.map(k=>cell('t_'+k,TECH[k].n+st(k))).join('');
  h+='</div>'}
 h+='</div>';$('#treeList').innerHTML=h;const card=$('#treeScr .card');if(card){card.style.maxWidth='96vw';card.style.width='96vw'}$('#treeScr').hidden=false;if(p){const sc=$('#treeList').lastElementChild;if(sc)sc.scrollLeft=Math.max(0,p.phase*198-40)}}
$('#treeBtn').onclick=treeChart;$('#treeBtn2').onclick=treeChart;
/* ===== firing: recoil and a blast along the barrel ===== */
function fireStamp(sh,tx,ty){if(!sh||sh.k!=='u')return;const a=PJ(sh.x,sh.y,0),b=PJ(tx,ty,0);sh.fT=S.t;sh.fA=Math.atan2(b[1]-a[1],b[0]-a[0])}
function fireKick(u){if(u.fT==null)return 0;const e=S.t-u.fT;if(e<0||e>.22)return 0;const d=U[u.type];return (1-e/.22)*(d.tag==='sie'||d.tag==='shp'?(d.ph>=6?3.2:1.6):d.ph>=4?1.1:0)}
function fireFx(g,u,p){if(u.fT==null)return;const e=S.t-u.fT;if(e<0||e>.16)return;const d=U[u.type];if(d.ph<4||d.tag==='inf'||d.tag==='cav'&&d.ph<5)return;const big=d.tag==='sie'||d.tag==='shp',mg=u.type==='mgun'||u.type==='gatling'||u.type==='smg'||u.type==='armcar',k=1-e/.16,len=(big?(mg?12:24):9)*k+4,h=(d.tag==='shp'?16:big?11:13)*US,ox=Math.cos(u.fA),oy=Math.sin(u.fA),r0=(big?13:6)*US,x=p[0]+ox*r0,y=p[1]-h+oy*r0*.6;
 g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(u.fA);const gr=g.createRadialGradient(0,0,.5,len*.4,0,len);gr.addColorStop(0,`rgba(255,250,210,${.95*k})`);gr.addColorStop(.45,`rgba(255,180,60,${.7*k})`);gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(len*.45,0,len,(big&&!mg?5:2.6)*k+1.2,0,0,7);g.fill();
 if(big&&!mg){g.beginPath();g.ellipse(2,0,3*k+1,7*k+2,0,0,7);g.fill()}if(mg){g.strokeStyle=`rgba(255,240,170,${.8*k})`;g.lineWidth=1;g.beginPath();g.moveTo(len,0);g.lineTo(len+26,0);g.stroke()}g.restore()}
function v102Tick(){mslTick();replayTick();leaderTick();if(S.tick%100===23)allyAskTick()}
/* ===== v103: gatehouses — one building, three wall pieces long, one big door, a painting for every age ===== */
/* which way should a gate lie at this tile? It follows the wall it is laid across. */
function gateTurn(type,x,y,o){const base=gateBase(type),wood=!!B[base].wood;
 const wl=(xx,yy)=>{if(xx<0||yy<0||xx>=W||yy>=H)return 0;const e=occ[yy*W+xx]&&ents.get(occ[yy*W+xx]);return e&&e.k==='b'&&e.o===o&&B[e.type].wall&&e.type!=='wire'?1:0};
 let sx=0,sy=0;for(let k=-2;k<=2;k++){sx+=wl(x+k,y);sy+=wl(x,y+k)}
 if(sy>sx)return base+'v';if(sx>sy)return base;
 const cur=B[type].rot?base+'v':base;if(canPlace(cur,cur===base?x-1:x,cur===base?y:y-1,o,false))return cur;
 const oth=cur===base?base+'v':base;return canPlace(oth,oth===base?x-1:x,oth===base?y:y-1,o,false)?oth:cur}
/* painted gatehouse (closed and open), flipped for gates that run down the map */
const GSPR=new Map();
function gateName(b){if(B[b.type].wood)return 'b_pgate';const er=eraOf(b.o);if(er)return 'b_gate_'+er;return P[b.o].style==='mid'&&ARTS.has('b_gate_sand')?'b_gate_sand':'b_gate'}
function gateCanvas(name,o,type){const k=name+'|'+o+'|'+type+'|'+(PCOL[o]||'');let c=GSPR.get(k);if(c)return c;const im=artImg(name);if(!im)return null;
 const d=B[type],v=d.h>d.w;let r=recolor(im,PCOL[o]!=null?PCOL[o]:null);
 if(v){const f=document.createElement('canvas');f.width=r.width;f.height=r.height;const g=f.getContext('2d');g.translate(f.width,0);g.scale(-1,1);g.drawImage(r,0,0);r=f}
 const Wt=(d.w+d.h)*HW*GATE_W,sc=im.width/Wt,Ht=im.height/sc;r.sc=sc;r.ox=Wt/2-(d.w-d.h)*HW/2;r.oy=Ht-(d.w+d.h)*HH-Wt*GATE_DY;r.art=1;GSPR.set(k,r);return r}
let GATE_W=1.0,GATE_DY=.02;
/* with paintings off (or still loading) the gate is drawn from three of the old code-drawn pieces */
function gateCode(b){const d=B[b.type],v=d.h>d.w,base=gateBase(b.type),sk=P[b.o].style,k='code|'+b.type+'|'+b.o+'|'+sk+'|'+bTier(b.o)+'|'+eraOf(b.o);let c=GSPR.get(k);if(c)return c;
 const s=bSprite(base,sk,b.o,bTier(b.o),v?5:10),S2=s.sc,Wt=(d.w+d.h)*HW+8,Ht=s.height/S2+(d.w+d.h)*HH;c=document.createElement('canvas');c.width=Math.ceil(Wt*S2);c.height=Math.ceil(Ht*S2);const g=c.getContext('2d');
 const ox=d.h*HW+4,oy=s.oy+2;for(let i=0;i<3;i++){const px=v?-i*HW:i*HW,py=i*HH;g.drawImage(s,(ox+px-s.ox)*S2,(oy+py-s.oy)*S2)}
 c.sc=S2;c.ox=ox;c.oy=oy;c.code=1;GSPR.set(k,c);return c}
function gateSprite(b,open){if(artOn()){const n=gateName(b);const c=gateCanvas(n+(open?'_open':''),b.o,b.type)||(open?null:gateCanvas(n,b.o,b.type));if(c||open)return c}return open?null:gateCode(b)}
function gateDraw(g,b,c,X,Y,w,h){const op=b.open||0;if(c.art&&op>.02){const o=gateSprite(b,true);if(o){const a=op<.5?2*op*op:1-2*(1-op)*(1-op);if(a<.98)g.drawImage(c,X,Y,w,h);g.globalAlpha=a;const p=PJ(b.x,b.y,0);g.drawImage(o,p[0]-o.ox,p[1]-o.oy,o.width/o.sc,o.height/o.sc);g.globalAlpha=1;return}}
 g.drawImage(g===ctx&&typeof mipOf==='function'?mipOf(c,h*cam.z*DPR):c,X,Y,w,h);
 if(b.locked){const p=PJ(b.x+b.w/2,b.y+b.h/2,26);g.fillStyle='#1a1410';g.fillRect(p[0]-5,p[1]-4,10,8);g.fillStyle='#e8c15a';g.fillRect(p[0]-4,p[1]-3,8,6);g.strokeStyle='#e8c15a';g.lineWidth=1.6;g.beginPath();g.arc(p[0],p[1]-4,3,Math.PI,0);g.stroke()}}
/* saves made before v103 hold one-tile gates: grow each into a gatehouse along its wall, or turn it back into wall */
function gateFix(old){for(const b of old){if(!ents.has(b.id))continue;const wood=b.type==='pgate';stampB(b,false);
  const tile=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return null;const i=y*W+x,e=occ[i]&&ents.get(occ[i]);if(e)return e.k==='b'&&e.o===b.o&&B[e.type].wall&&e.type!=='wire'&&e.w===1&&e.h===1?e:null;return block[i]||ter[i]===1||ter[i]===4?null:0};
  let best=null;for(const v of [0,1]){const a=tile(b.x-(v?0:1),b.y-(v?1:0)),c=tile(b.x+(v?0:1),b.y+(v?1:0));if(a===null||c===null)continue;const sc=(a?1:0)+(c?1:0);if(!best||sc>best.sc)best={v,a,c,sc}}
  if(!best){b.type=wood?'palisade':'wall';b.hp=Math.min(b.hp,B[b.type].hp);stampB(b,true);continue}
  for(const e of [best.a,best.c])if(e){stampB(e,false);ents.delete(e.id);const i=blds.indexOf(e);if(i>=0)blds.splice(i,1)}
  const f=b.hp/(wood?500:2200);b.type=(wood?'pgate':'gate')+(best.v?'v':'');const d=B[b.type];if(best.v)b.y-=1;else b.x-=1;b.w=d.w;b.h=d.h;b.hp=Math.max(1,Math.round(Math.min(1,f)*bMaxHp(b)));stampB(b,true)}}
/* ---------- v112: talk to the rival leaders ----------
   A scripted chat. You pick a tone (or type something, which is sorted into a tone by its words) and the leader answers in character.
   What you say moves their opinion of you (ai.op, -100..100), and opinion decides whether they agree to truces, alliances and tribute.
   Open with the small speech button beside the allies button, or press C or Enter on a keyboard. */
const CHAT_MOODS=[['friendly','🙂','Friendly'],['flatter','🌹','Flatter'],['joke','😄','Joke'],['boast','💪','Boast'],['insult','🤬','Insult'],['threat','⚔','Threaten']];
const CHAT_ASKS=[['truce','🕊','Ask for a truce'],['ally','🤝','Propose an alliance'],['gift','🎁','Send 100 gold'],['demand','💰','Demand tribute'],['plans','❓','Ask their plans'],['embargo','🚫','Embargo / lift embargo']];
const CHAT_YOU={embargo:['Our ports and markets are closed to you from this day.','About our trade: I have new orders for my merchants.'],friendly:['Good day to you. I hope your harvest is good.','I bear you no ill will. There is room for both our realms.','Greetings, neighbour. How fares your people?'],
 flatter:['Your realm is the envy of the world. Truly you rule wisely.','No ruler alive commands such respect as you do.','Your builders are artists and your soldiers are lions.'],
 joke:['I hear your scouts got lost in their own town square.','Shall we settle this with a pie-eating contest instead?','My jester does an excellent impression of you. Very flattering. Mostly.'],
 boast:['My army could cover your fields from fence to fence.','My walls have never fallen and my treasury has never been empty.','Every soldier of mine is worth three of anyone else\'s.'],
 insult:['You are a coward hiding behind a crown you stole.','Your soldiers fight like frightened sheep and you lead them like one.','I have seen better rulers minding pigs.'],
 threat:['Yield now, or I will burn your town to the ground.','My army is coming. Open your gates or lose them.','This is your only warning. Stand aside or be crushed.'],
 truce:['Let us put down our swords for a while. A truce?'],ally:['Our realms would be stronger together. Join me.'],gift:['Please accept this gold as a sign of goodwill.'],demand:['Pay me tribute, and I may let you keep your crown.'],plans:['Tell me honestly: what are you planning?'],
 talk:['...']};
/* replies: [warm, neutral, cold] */
const CHAT_R={friendly:[['And to you, friend. May our peoples trade and prosper.','Kind words are rare in these times. I will remember yours.','You are welcome at my table whenever you ride this way.'],['Polite enough. We shall see whether your deeds match.','Good day. Keep to your borders and we will get on.','Hm. A civil word costs nothing, I suppose.'],['Save your pleasantries. I know what you are.','Honey on the tongue, a knife in the sleeve. No.','Do not waste my time with smiles.']],
 flatter:[['You are too kind, though you are not wrong.','Ha! Go on, I am listening.','Flattery from a friend is a gift. I accept it.'],['A smooth tongue. What is it you want?','Pretty words. I have courtiers for that.','I have heard it before, but it never hurts to hear it again.'],['You grovel well. It will not save you.','I trust a flatterer less than an enemy.','Keep your sweet words. They sicken me.']],
 joke:[['Ha! You should be on a stage, not a throne.','I have not laughed so hard since the last tax collector fell in the moat.','Good! A ruler who can laugh is one I can deal with.'],['Hm. My jester is funnier, and he is not very funny.','A joke. In wartime. How bold.','I will pretend that was amusing.'],['You mock me? You will choke on that laugh.','Jest while you can.','Nobody here is laughing.']],
 boastBig:[['You have earned the right to say so.','I believe it. Better you beside me than against me.','Strong indeed. I am glad we are on good terms.'],['Your banners are many, I grant you. We watch them closely.','Numbers are not everything. But yes, we have counted yours.','Loud, but not untrue.'],['A big army makes a big grave.','Crow all you like. We are not frightened.','We have beaten larger hosts than yours.']],
 boastSmall:[['Ha! Dear friend, my scouts can count.','Brave words from a small camp. I like your spirit.','Come back when it is true and I will toast you.'],['My scouts tell a different story.','Is that so? I see more boasting than soldiers.','Empty barrels make the most noise.'],['You? Do not make me laugh.','A mouse roaring at a lion.','Pathetic. We know exactly how weak you are.']],
 insult:[['That was unworthy of you. I had thought better of our friendship.','Careful. Even my patience has an end.','I will forget you said that. Once.'],['You will regret those words.','An insult is a debt. I always collect.','So that is how it is. Very well.'],['Then let steel answer you.','Good. I was tired of pretending.','Every word of that will be paid for in blood.']],
 threatCow:[['There is no need for this between us. But I hear you.','You would turn on a friend? ...Very well. We will keep our distance.','Put up your sword. You have made your point.'],['...We will stay our hand. For now.','Your army is larger. I am not a fool. We will wait.','Very well. We do not seek a battle we cannot win today.'],['One day your army will be elsewhere. We will be waiting.','We withdraw. Do not mistake it for fear.','You win this day with numbers alone.']],
 threatDefy:[['Threats? From you? I am disappointed.','You forget who holds the bigger stick, friend.','Think again before you speak to me so.'],['Come, then. We are ready for you.','You threaten me with that rabble?','Bold. Foolish, but bold.'],['Then come and die.','We march on you first.','You have just chosen the hour of your own ruin.']],
 talk:[['It is always a pleasure to hear from you.','Speak freely, friend.','I am listening.'],['I hear you. Is there a point?','Words, words. What do you want?','Go on.'],['I have nothing to say to you.','Speak to my soldiers. They are on their way.','Be brief.']]};
const CHAT_TAIL={rusher:['My riders grow restless.','We do not sit still for long.'],boomer:['Now, back to my ledgers.','Gold talks louder than either of us.'],turtle:['My walls will outlast this talk.','We are in no hurry.'],balanced:['We shall see what tomorrow brings.','Time will tell.']};
const CHAT_WORDS={insult:/\b(idiot|stupid|fool|coward|pig|dog|scum|loser|ugly|weak|pathetic|trash|dumb|moron|hate you|suck|worthless|clown|rat|filth|shut up|liar|thief|swine|bastard|damn|hell|ass)\b/,
 threat:/\b(destroy|crush|burn|kill|surrender|yield|die|doom|conquer|invade|attack you|wipe|annihilat|or else|warning|slaughter|raze|war)\b/,
 truce:/\b(truce|peace|cease|stop fighting|no more war|armistice)\b/,ally:/\b(ally|allies|alliance|join me|join us|together|team up|side with)\b/,
 gift:/\b(gift|present|here is gold|take this|i give)\b/,demand:/\b(tribute|pay me|pay up|give me gold|give me your|hand over|ransom)\b/,
 plans:/\b(plan|plans|planning|what are you doing|what will you|when will you attack|intend|up to|scheming)\b/,
 flatter:/\b(great|wise|magnificent|glorious|beautiful|brilliant|greatest|admire|noble|majesty|mighty|envy|splendid|genius|respect you|amazing)\b/,
 joke:/\b(joke|funny|lol|haha|ha ha|jester|laugh|knock knock|pie)\b/,boast:/\b(my army|my soldiers|my walls|i am the best|i am stronger|strongest|unbeatable|invincible|i will win|richest)\b/,
 friendly:/\b(hello|hi|hey|greetings|good day|good morning|friend|thanks|thank you|please|well met|how are you|welcome|sorry|apolog)\b/};
function chatMood(txt){const s=' '+String(txt).toLowerCase()+' ';for(const k of ['insult','threat','truce','ally','demand','gift','plans','boast','flatter','joke','friendly'])if(CHAT_WORDS[k].test(s))return k;return 'talk'}
const chatLeaders=()=>P.filter(p=>p.i&&p.ai&&p.alive!==false);
function chatOp(p){const ai=p.ai;if(ai.op==null)ai.op=myTeam(p.i)?45:({rusher:-15,boomer:8,turtle:0}[persOf(p)]||0);return ai.op}
function chatAdd(p,d){p.ai.op=clamp(chatOp(p)+d,-100,100)}
const chatWord=o=>o>=70?'Devoted':o>=40?'Friendly':o>=15?'Warm':o>-15?'Neutral':o>-40?'Wary':o>-70?'Cold':'Hostile';
const chatCol=o=>o>=40?'#7fe06a':o>=15?'#b9e08a':o>-15?'#e8dcc0':o>-40?'#f0c060':'#ff7a5a';
let chatWho=-1,chatLog={};
const chatPick=a=>a[(Math.random()*a.length)|0];
function chatReply(p,key){const o=chatOp(p),tier=o>=20?0:o>-20?1:2;let r=chatPick(CHAT_R[key][tier]);if(Math.random()<.3)r+=' '+chatPick(CHAT_TAIL[persOf(p)]);return r}
function chatSay(p,kind,typed){const ai=p.ai,me=P[0],ally=myTeam(p.i),ma=armyOf(0),ta=armyOf(p.i),log=chatLog[p.i]||(chatLog[p.i]=[]);const you=typed||chatPick(CHAT_YOU[kind]);log.push(['you',you]);
 /* a leader only puts up with so much talk at a time */
 if(ai.chatT==null||S.t-ai.chatT>120){ai.chatT=S.t;ai.chatN=0}ai.chatN++;if(ai.chatN>10){log.push(['them','Enough talk for now. I have a realm to run.']);return}
 const used=ai.chatUsed||(ai.chatUsed={}),fresh=!(used[kind]>S.t);used[kind]=S.t+90;const add=d=>{if(fresh||d<0)chatAdd(p,d)};let r='',note='';
 const provoke=s=>{if(!ally&&!peace()&&!truceOn(0,p.i)){ai.nextWave=Math.min(ai.nextWave,ai.t+s);note='Their army is stirring.'}},calm=s=>{if(!ally){ai.nextWave=Math.max(ai.nextWave,ai.t+s);note='Their attack is put off for a while.'}};
 if(kind==='friendly'){add(ally?4:6);r=chatReply(p,'friendly')}
 else if(kind==='flatter'){const pr=persOf(p);add(pr==='rusher'?-3:pr==='balanced'?5:9);r=pr==='rusher'&&Math.random()<.6?'Flattery is for courtiers. Speak plainly or not at all.':chatReply(p,'flatter')}
 else if(kind==='joke'){const good=Math.random()<(chatOp(p)>=0?.7:.45);add(good?8:-5);r=chatPick(CHAT_R.joke[good?(chatOp(p)>=20?0:1):2])}
 else if(kind==='boast'){const big=ma>ta*1.2;add(big?(ally?3:-2):-4);r=chatReply(p,big?'boastBig':'boastSmall')}
 else if(kind==='insult'){add(ally?-20:-15);r=chatReply(p,'insult');if(persOf(p)!=='turtle')provoke(50)}
 else if(kind==='threat'){if(ally){add(-18);r=chatReply(p,'threatDefy')}else if(ma>ta*1.3&&ma>=6){add(-8);r=chatReply(p,'threatCow');calm(150)}else{add(-10);r=chatReply(p,'threatDefy');provoke(45)}}
 else if(kind==='gift'){if(me.res.gold<100){log.pop();log.push(['note','You do not have 100 gold to send.']);ai.chatN--;return}me.res.gold-=100;p.res.gold+=100;chatAdd(p,12);ai.tribT=S.t;r=chatPick(['A generous gift. It will not be forgotten.','Gold speaks well of you. My thanks.','Hm. Perhaps I have misjudged you.']);calm(150)}
 else if(kind==='truce'){if(ally)r='We are already at peace, friend.';else if(truceOn(0,p.i))r='We already have a truce. I keep my word.';else if(S.t<(ai.truceAskT||0))r='We spoke of this only just now. Ask again later.';
  else{ai.truceAskT=S.t+240;const ok=chatOp(p)>=15||ta<=ma*1.1||S.t-(ai.tribT||-999)<180;if(ok&&chatOp(p)>-45){setTruce(0,p.i,300);r=chatPick(['Agreed. Five minutes of peace. Use them well.','Very well. My soldiers will stand down for a time.']);note='Truce for 5 minutes.'}else{add(-2);r=chatPick(['A truce? When I am winning? No.','Why would I stop now? Make it worth my while.','Not while I still remember your words.'])}}}
 else if(kind==='ally'){const others=rivalsOf0().filter(q=>q!==p);if(ally)r='We already march together.';else if(S.mission)r='Not in this war. Our quarrel must be settled on the field.';else if(!others.length)r='You and I are the last two crowns standing. One of us must fall.';
  else if(chatOp(p)>=55){joinTeam(p.i);chatAdd(p,10);r=chatPick(['Then it is sworn. Your enemies are mine.','Together, then. Let the others tremble.']);note='Alliance formed!';sfx('win');chron(`We talked the ${p.civN} into an alliance.`)}
  else{r=chatOp(p)>=25?'Not yet. I am warming to you, but trust takes time.':chatOp(p)>-15?'An alliance? We hardly know each other. Earn it.':'I would sooner ally with the wolves.'}}
 else if(kind==='demand'){if(ally){add(-12);r='You demand tribute from a friend? Mind your manners.'}else if(S.t<(ai.demT||0))r='You have had all you will get from me for now.';
  else if(ma>ta*1.5&&ma>=8){ai.demT=S.t+300;const amt=Math.min(300,Math.round(Math.max(0,p.res.gold)*.3/10)*10);if(amt<20){r='My treasury is bare. Take the cobwebs.'}else{p.res.gold-=amt;me.res.gold+=amt;add(-12);r=chatPick(['...Take it, and choke on it.','Here. Now keep your soldiers away from my walls.']);note=`They pay you ${amt} gold.`}}
  else{add(-6);r=chatPick(['Tribute? To you? Come and take it.','You are in no position to demand anything.']);provoke(60)}}
 else if(kind==='embargo'){if(ally){r='Between allies? You jest.';}else{const on=!V().emb[p.i];embargoSet(p.i,on);r=on?'So be it. You will find my gates shut to your merchants as well.':'Sense at last. Let the carts roll again.';note=on?'Embargo declared: their trade is cut off, and they like you less for it.':'Embargo lifted.'}}
 else if(kind==='plans'){if(ally||chatOp(p)>=30){const m=Math.max(0,Math.round((ai.nextWave-ai.t)/60));const foe=P.find(q=>q.alive!==false&&isEnemy(p.i,q.i)&&q.i!==0);r=ally?(foe?`We mean to strike the ${foe.civN} in about ${m||1} minute${m>1?'s':''}. Join us if you can.`:'We are building our strength. Call if you need us.'):(ai.saving?'I am saving for the next age, if you must know. No attack soon.':`Since you ask as a friend: my army will be ready in about ${m||1} minute${m>1?'s':''}. I would rather not use it on you.`)}
  else r=chatPick(['Wouldn\'t you like to know.','You will find out soon enough.','My plans are my own.','Watch your borders. That is all I will say.'])}
 else{add(1);r=chatReply(p,'talk')}
 log.push(['them',r]);if(note)log.push(['note',note]);if(log.length>40)log.splice(0,log.length-40)}
function chatDraw(){const ls=chatLeaders();const box=$('#chatBody');if(!ls.length){box.innerHTML='<p class="sub">There is no one to talk to in this game.</p>';return}if(!ls.some(p=>p.i===chatWho))chatWho=ls[0].i;const p=P[chatWho],o=Math.round(chatOp(p)),log=chatLog[p.i]||[];
 const tabs=ls.length>1?'<div class="seg wrap" style="margin-bottom:6px">'+ls.map(q=>`<button data-cw="${q.i}" class="${q.i===chatWho?'on':''}"><i class="sw" style="background:${PCOL[q.i]}"></i>${leaderName(q).split(' ').slice(-1)[0]}</button>`).join('')+'</div>':'';
 const head=`<div style="overflow:hidden;margin-bottom:6px">${leaderImg(p,52)}<b>${leaderName(p)}</b> <small>of the ${p.civN} · ${myTeam(p.i)?'your ally':truceOn(0,p.i)?'truce':'at war'}</small><br><small>Thinks of you: <b style="color:${chatCol(o)}">${chatWord(o)}</b></small></div>`;
 const lines=log.length?log.slice(-7).map(([w,t])=>w==='you'?`<div style="text-align:right;margin:3px 0"><span style="display:inline-block;background:#3b4f6b;border-radius:10px 10px 2px 10px;padding:4px 9px;max-width:85%;text-align:left">${t}</span></div>`:w==='them'?`<div style="margin:3px 0"><span style="display:inline-block;background:#4a321f;border:1px solid ${PCOL[p.i]};border-radius:10px 10px 10px 2px;padding:4px 9px;max-width:85%">“${t}”</span></div>`:`<div style="text-align:center;margin:3px 0;color:#f2cf6a;font-size:12px"><i>${t}</i></div>`).join(''):'<p class="sub" style="margin:4px 0">Pick how to speak to them, or type your own words.</p>';
 box.innerHTML=tabs+head+`<div id="chatLines" style="max-height:34vh;overflow:auto;margin-bottom:6px">${lines}</div>`+'<div class="seg wrap">'+CHAT_MOODS.map(([k,e,n])=>`<button data-cm="${k}">${e} ${n}</button>`).join('')+'</div><div class="seg wrap" style="margin-top:5px">'+CHAT_ASKS.map(([k,e,n])=>`<button data-cm="${k}">${e} ${n}</button>`).join('')+'</div>'+`<div class="row" style="margin-top:6px;gap:6px"><input id="chatIn" maxlength="120" placeholder="Or type what you want to say…" style="flex:1;min-width:0"><button class="big" id="chatSend" style="flex:0 0 auto;padding:8px 14px">Say</button></div>`;
 box.querySelectorAll('[data-cw]').forEach(b=>b.onclick=()=>{chatWho=+b.dataset.cw;chatDraw()});box.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{chatSay(P[chatWho],b.dataset.cm);chatDraw()});
 const send=()=>{const v=$('#chatIn').value.trim();if(!v)return;const safe=v.replace(/[<>&]/g,'');chatSay(P[chatWho],chatMood(safe),safe);chatDraw();const i=$('#chatIn');if(i&&matchMedia('(pointer:fine)').matches)i.focus()};$('#chatSend').onclick=send;$('#chatIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')send();if(e.key==='Escape')chatClose()};$('#chatIn').onkeyup=e=>e.stopPropagation();
 const cl=$('#chatLines');if(cl)cl.scrollTop=cl.scrollHeight}
let chatWasPaused=false;
function chatOpen(){if(!running||!S||S.spectate||S.editor||!$('#chatScr').hidden)return;if(!chatLeaders().length){toast('There is no one to talk to in this game.');return}chatWasPaused=paused;paused=true;chatDraw();$('#chatScr').hidden=false}
function chatClose(){$('#chatScr').hidden=true;paused=chatWasPaused;panelDirty=true}
$('#chatBtn').onclick=chatOpen;$('#chatClose').onclick=chatClose;
addEventListener('keydown',e=>{if(!running||!S)return;const k=e.key.toLowerCase(),t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;if((k==='c'||k==='enter')&&!e.ctrlKey&&!e.metaKey&&$('#chatScr').hidden&&[...document.querySelectorAll('.screen')].every(s=>s.hidden)){e.preventDefault();chatOpen()}else if(k==='escape'&&!$('#chatScr').hidden)chatClose()});
/* opinion matters between talks too: a leader who likes you offers a truce now and then, one who hates you comes sooner; feelings cool slowly toward where they started */
function chatTick(){if(!S||S.t<30||(S.tick/20|0)%30)return;$('#chatBtn').hidden=!running||S.spectate||!chatLeaders().length;if(S.mission||S.tut||S.spectate)return;for(const p of chatLeaders()){const ai=p.ai,o=chatOp(p),base=myTeam(p.i)?45:0;ai.op=o+(o>base?-1:o<base?1:0);if(myTeam(p.i)||peace())continue;
  if(o>=50&&!truceOn(0,p.i)&&S.t>(ai.opTruceT||0)&&Math.random()<.35){ai.opTruceT=S.t+420;setTruce(0,p.i,180);toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“We have spoken well of late. My soldiers will leave you be for a while.”`,'chat');(chatLog[p.i]||(chatLog[p.i]=[])).push(['note','They granted you a 3-minute truce on their own.'])}
  else if(o<=-50&&!truceOn(0,p.i)&&S.t>(ai.opWarT||0)&&Math.random()<.35){ai.opWarT=S.t+300;ai.nextWave=Math.min(ai.nextWave,ai.t+60);toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“I have not forgotten what you said to me.”`,'chat')}}}

/* ---------- airfields: landing strip, parked aircraft, take-off and landing (v116) ----------
   Every airfield lays out a landing strip on free ground beside it (b._st) and keeps it clear of buildings (stripM).
   An aircraft with nothing to do flies home, lands along the strip, taxis to a parking spot beside the hangar and
   sits there (u.gnd). Given an order it taxis out and takes off down the strip. Helicopters, and planes whose field
   has no room for a strip, set down and lift off on the spot; carrier aircraft park on the deck.
   u.fl = {st, b, slot, ...}: appr -> final -> in -> park -> out -> roll, or appr -> down -> park -> up.
   u.alt 0..1 scales the drawn height; u.gnd 1 = wheels on the ground (can be hit by anything, burns no fuel). */
let stripM=null;
const TAXI=1.35;
function stripTileOk(i,self){if(ter[i]===1||ter[i]===4||block[i]||resT[i])return false;if(stripM&&stripM[i]&&stripM[i]!==self)return false;const o=occ[i]&&ents.get(occ[i]);if(o&&o.k==='b'&&!B[o.type].road)return false;return true}
function stripFind(b,taken){let best=null;const tag=(b.id%250)+1;
 const LN=b.w+8,CN=4+(b.w>>1);const sides=[[b.x-4,b.y+b.h,1,0],[b.x-4,b.y-1,1,0],[b.x+b.w,b.y-4,0,1],[b.x-1,b.y-4,0,1]];
 for(const [sx,sy,dx,dy] of sides){const ok=[];for(let k=0;k<LN;k++){const x=sx+dx*k,y=sy+dy*k;ok.push(x>=1&&y>=1&&x<W-1&&y<H-1&&stripTileOk(y*W+x,tag)&&!(taken&&taken.has(y*W+x)))}
  /* the run of free tiles that passes the field's own side (k 3..5) */if(!ok[CN])continue;let a=CN,z=CN;while(a>0&&ok[a-1])a--;while(z<LN-1&&ok[z+1])z++;while(z-a+1>LN-2){if(CN-a>z-CN)a++;else z--}const n=z-a+1,sc=n+(sy===b.y+b.h?1.6:sx===b.x+b.w?1.1:0);/* prefer the sides in front of the hangar, where the strip is in plain view */if(n>=4&&(!best||sc>best.sc))best={x:sx+dx*a,y:sy+dy*a,dx,dy,n,sc}}
 return best}
function stripValid(b,key){const s=b[key||'_st'];if(!s||!s.n)return false;const tag=(b.id%250)+1;for(let k=0;k<s.n;k++){const i=(s.y+s.dy*k)*W+s.x+s.dx*k;if(!stripTileOk(i,tag))return false}return true}
const STK=['_st','_st2'];const stripTiles=s=>{const t=[];if(s&&s.n)for(let k=0;k<s.n;k++)t.push((s.y+s.dy*k)*W+s.x+s.dx*k);return t};
/* An air base: where there is room on one side, two long parallel runways (rows 1 and 3 out from the hangar) with an
   apron in front of the hangar (row 0, parking and helipads) and a median between the runways (row 2). Where there is
   not, the old layout: a strip along one side and, if it fits, a second on another side. */
function baseFind(b){const tag=(b.id%250)+1;let best=null;const LN=b.w+8,CN=4+(b.w>>1);
 const sides=[[b.x-4,b.y+b.h,1,0,0,1,4],[b.x+b.w,b.y-4,0,1,1,0,1.1],[b.x-4,b.y-1,1,0,0,-1,0],[b.x-1,b.y-4,0,1,-1,0,0]];
 for(const [sx,sy,dx,dy,ox,oy,bon] of sides){const ok=[];for(let k=0;k<LN;k++){let o=true;for(let d=0;d<4&&o;d++){const x=sx+dx*k+ox*d,y=sy+dy*k+oy*d;o=x>=1&&y>=1&&x<W-1&&y<H-1&&stripTileOk(y*W+x,tag)}ok.push(o)}
  if(!ok[CN])continue;let a=CN,z=CN;while(a>0&&ok[a-1])a--;while(z<LN-1&&ok[z+1])z++;const n=z-a+1;if(n<5)continue;const sc=n+bon;if(!best||sc>best.sc)best={sc,n,row:d=>({x:sx+dx*a+ox*d,y:sy+dy*a+oy*d,dx,dy,n})}}
 return best}
const airTiles=b=>stripTiles(b._st).concat(stripTiles(b._st2),b._ap?stripTiles(b._ap[0]).concat(stripTiles(b._ap[1])):[]);
function airLayOk(b){if(!b._st||!b._st.n||!stripValid(b,'_st'))return false;if(b._st2&&b._st2.n&&!stripValid(b,'_st2'))return false;if(b._ap){const tag=(b.id%250)+1;for(const r of b._ap)for(const i of stripTiles(r))if(!stripTileOk(i,tag))return false}return true}
function airfieldTick(){if(!S||S.editor)return;if(!stripM||stripM.length!==N)stripM=new Uint8Array(N);else stripM.fill(0);
 const afs=blds.filter(b=>b.type==='airfield'&&!b.dead);
 for(const b of afs)for(const i of airTiles(b))stripM[i]=(b.id%250)+1;
 for(const b of afs){const tag=(b.id%250)+1,busy=()=>units.some(u=>u.fl&&u.fl.b===b.id&&u.fl.st!=='park');
  if(airLayOk(b)){/* a cramped field grows into a full base when the ground is cleared */if(b._ap||(b._upT||0)>S.t)continue;b._upT=S.t+30;if(busy())continue;for(const i of airTiles(b))stripM[i]=0;const L=baseFind(b);if(L){b._st=L.row(1);b._st2=L.row(3);b._ap=[L.row(0),L.row(2)];airRepark(b)}for(const i of airTiles(b))stripM[i]=tag;continue}
  for(const i of airTiles(b))stripM[i]=0;if(b._stT>S.t){b._st={n:0};b._st2={n:0};b._ap=null;continue}
  const L=baseFind(b);if(L){b._st=L.row(1);b._st2=L.row(3);b._ap=[L.row(0),L.row(2)]}else{const s1=stripFind(b,null);b._st=s1||{n:0};b._st2=(s1&&stripFind(b,new Set(stripTiles(s1))))||{n:0};b._ap=null}
  b._stT=S.t+(b._st.n?0:20);for(const i of airTiles(b))stripM[i]=tag;airRepark(b)}}
/* the layout changed under parked aircraft: move them to the new parking spots */
function airRepark(b){for(const u of units)if(u.fl&&u.fl.b===b.id&&u.fl.st==='park'&&!u.fl.car){u.fl.slot=null;const sl=airSlotFor(u,b);u.fl.slot=sl.i;u.fl.px=sl.x;u.fl.py=sl.y;u.x=sl.x;u.y=sl.y;u.fl.ri=0}}
const stripOf=(b,ri)=>{if(!b||b.type!=='airfield')return null;const s=ri?b._st2:b._st;return s&&s.n?s:ri&&b._st&&b._st.n?b._st:null};
/* parking spots: the apron in front of the hangar first (its far end is the helipads), then the ring of free tiles round the hangar */
function airSlots(b){const out=[];if(b._ap){const r=b._ap[0];for(let k=r.n-1;k>=0;k-=2){const x=r.x+r.dx*k,y=r.y+r.dy*k,i=y*W+x;if(block[i])continue;out.push({x:x+.5,y:y+.5,pad:out.length<2?1:0})}}
 const c=[];for(let y=b.y-2;y<=b.y+b.h+1;y++)for(let x=b.x-2;x<=b.x+b.w+1;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i]||resT[i]||(stripM&&stripM[i]))continue;const ring=Math.max(b.x-x,x-(b.x+b.w-1),b.y-y,y-(b.y+b.h-1));c.push({x:x+.5,y:y+.5,ring})}
 const s=stripOf(b),ex=s?s.x+s.dx*(s.n-1)+.5:b.x+1.5,ey=s?s.y+s.dy*(s.n-1)+.5:b.y+b.h+.5;c.sort((p,q)=>(p.ring-q.ring)*3+Math.hypot(p.x-ex,p.y-ey)-Math.hypot(q.x-ex,q.y-ey));
 for(const p of c){if(out.length>=18)break;if(out.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>=1.9))out.push(p)}return out}
const isVtol=u=>u.type==='heli'||u.type==='theli'||u.type==='drone';
function airSlotFor(u,b){const sl=airSlots(b);if(!sl.length)return{x:b.x+b.w/2,y:b.y+b.h+.5,i:0};const used=new Set();for(const o of units)if(o!==u&&o.fl&&o.fl.b===b.id&&o.fl.slot!=null)used.add(o.fl.slot);const vt=isVtol(u);let i=-1;
 /* helicopters take the helipads, aeroplanes the stands */for(let k=0;k<sl.length&&i<0;k++)if(!used.has(k)&&(!!sl[k].pad===vt))i=k;for(let k=0;k<sl.length&&i<0;k++)if(!used.has(k))i=k;if(i<0)i=sl.length-1;return{x:sl[i].x,y:sl[i].y,i}}
const DECK=[[-.5,-.2],[.4,.25],[-.1,.5],[.6,-.4],[0,0],[-.7,.4]];
function airHome(u){let best=null,bd=1e9;for(const c of units)if(c.o===u.o&&c.type==='carrier'&&!c.dead){const d=Math.hypot(c.x-u.x,c.y-u.y);if(d<bd){bd=d;best=c}}for(const b of blds)if(b.o===u.o&&b.type==='airfield'&&b.built>=1&&!b.dead){const d=Math.hypot(b.x+b.w/2-u.x,b.y+b.h/2-u.y);if(d<bd){bd=d;best=b}}return best}
function flyTo(u,x,y,spd,dt){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<1e-4)return 0;const m=Math.min(d,spd*dt);u.x+=dx/d*m;u.y+=dy/d*m;u.mv=1;if(d>.15)faceTo(u,x,y);return d-m}
/* is another aircraft using this field's runway? (to=1: asking to taxi out) */
function stripBusy(u,bid,to,ri){ri=ri||0;const hb=ents.get(bid),two=hb&&hb._st2&&hb._st2.n;for(const o of units){if(o===u||!o.fl||o.fl.b!==bid)continue;if(two&&(o.fl.ri||0)!==ri)continue;const st=o.fl.st;if(st==='final'||st==='out'||(st==='roll'&&(o.alt||0)<.35)||(!to&&st==='in'&&(o.fl.s||0)<1e9&&Math.hypot(o.x-o.fl.px,o.y-o.fl.py)>2.5))return true}return false}
function landStart(u){const b=airHome(u);if(!b)return false;u.path=null;u.idl=0;
 if(b.k==='u'){const used=new Set();for(const o of units)if(o!==u&&o.fl&&o.fl.b===b.id)used.add(o.fl.slot);let i=0;while(used.has(i)&&i<DECK.length-1)i++;u.fl={st:'appr',b:b.id,slot:i,car:1,v:1};return true}
 const vt=u.type==='heli'||u.type==='theli'||u.type==='drone',s=vt?null:stripOf(b),sl=airSlotFor(u,b);u.fl={st:'appr',b:b.id,slot:sl.i,px:sl.x,py:sl.y,v:s?0:1,ri:s?stripPick(u,b):0};return true}
/* the runway with the fewest aircraft on it or coming in */
function stripPick(u,b){if(!(b._st2&&b._st2.n))return 0;const n=[0,0];for(const o of units){if(o===u||!o.fl||o.fl.b!==b.id)continue;const st=o.fl.st;if(st==='appr'||st==='final'||st==='out'||st==='roll'||st==='in')n[o.fl.ri?1:0]++}return n[1]<n[0]?1:0}
/* runs before the normal unit logic; true = the aircraft is busy landing, parked or taking off */
function flight(u,dt){let f=u.fl;
 if(u.born==null){u.born=1;if(!f&&!u.gnd){/* fresh from the hangar (or an old save): start parked if we are at a field */const b=blds.find(q=>q.o===u.o&&q.type==='airfield'&&q.built>=1&&Math.hypot(q.x+q.w/2-u.x,q.y+q.h/2-u.y)<q.w/2+2.2);if(b){const sl=airSlotFor(u,b);u.x=sl.x;u.y=sl.y;u.alt=0;u.gnd=1;f=u.fl={st:'park',b:b.id,slot:sl.i,px:sl.x,py:sl.y,v:u.type==='heli'||u.type==='theli'||u.type==='drone'||!stripOf(b)?1:0}}}}
 if(!f){u.gnd=0;if(u.alt!=null&&u.alt<1)u.alt=Math.min(1,u.alt+dt);
  if(!u.task&&!(u.path&&u.path.length)){u.idl=(u.idl||0)+dt;const h=airHome(u);if(h){const hd=Math.hypot((h.k==='u'?h.x:h.x+h.w/2)-u.x,(h.k==='u'?h.y:h.y+h.h/2)-u.y);if(u.idl>(hd<7?2.5:9))landStart(u)}}else u.idl=0;
  return !!u.fl}
 const b=ents.get(f.b),gone=!b||b.dead||(b.k==='b'&&b.o!==u.o),spd=uSpd(u),s=!gone&&!f.v?stripOf(b,f.ri):null,want=!!u.task;
 /* an order while still in the air cancels the landing; on the ground it means take off */
 if(want&&(f.st==='appr'||((f.st==='final'||f.st==='down')&&(u.alt==null?1:u.alt)>.45))){u.fl=null;u.gnd=0;return false}
 if(gone&&f.car){/* the carrier is gone: get airborne */u.fl=null;u.gnd=0;return false}
 if(gone&&f.st!=='park'&&f.st!=='up'&&f.st!=='roll'){if((u.alt==null?1:u.alt)>0){u.fl=null;u.gnd=0;return false}f.st='park'}
 const sx=s?s.x+.5:0,sy=s?s.y+.5:0,L=s?s.n-1:0;
 switch(f.st){
  case 'appr':{u.alt=1;u.gnd=0;if(f.car){const tx=b.x+DECK[f.slot][0],ty=b.y+DECK[f.slot][1];if(flyTo(u,tx,ty,spd,dt)<.3)f.st='down';break}
   if(!s){f.v=1;if(flyTo(u,f.px,f.py,spd,dt)<.2)f.st='down';break}
   if(flyTo(u,sx-s.dx*3.5,sy-s.dy*3.5,spd,dt)<.25&&!stripBusy(u,f.b,0,f.ri)){f.st='final';f.s=0}else if(s&&b._st2&&b._st2.n&&Math.hypot(u.x-(sx-s.dx*3.5),u.y-(sy-s.dy*3.5))<.3){/* our runway is in use: go round to the other one if it is free */const o2=f.ri?0:1;if(!stripBusy(u,f.b,0,o2))f.ri=o2}break}
  case 'final':{if(!s){f.v=1;f.st='appr';break}const tot=3.5+L*.8,k=clamp(f.s/tot,0,1),v=spd+(TAXI-spd)*k;f.s+=v*dt;const q=Math.min(f.s,tot)-3.5;u.x=sx+s.dx*q;u.y=sy+s.dy*q;u.mv=1;faceTo(u,u.x+s.dx,u.y+s.dy);
   u.alt=clamp(1-f.s/(3.5+L*.3),0,1);u.gnd=u.alt<=0?1:0;if(f.s>=tot){u.alt=0;u.gnd=1;f.st='in'}break}
  case 'down':{if(f.car){u.x=b.x+DECK[f.slot][0];u.y=b.y+DECK[f.slot][1]}u.alt=Math.max(0,(u.alt==null?1:u.alt)-dt/1.3);u.mv=1;if(u.alt<=0){u.gnd=1;f.st='park'}break}
  case 'in':{u.alt=0;u.gnd=1;if(want){f.st='out';break}if(flyTo(u,f.px,f.py,TAXI,dt)<.08){f.st='park';if(s)faceTo(u,u.x+s.dx,u.y+s.dy)}break}
  case 'park':{u.alt=0;u.gnd=1;if(f.car&&!gone){u.x=b.x+DECK[f.slot][0];u.y=b.y+DECK[f.slot][1]}
   if(want){if(peace()&&u.task.k==='atk'){u.task=null;break}if(s&&stripBusy(u,f.b,1,f.ri)){const o2=f.ri?0:1;if(b._st2&&b._st2.n&&!stripBusy(u,f.b,1,o2))f.ri=o2;break}f.st=s?'out':'up';break}
   /* parked aircraft still keep watch, and scramble if an enemy comes close */idleThink(u,dt);break}
  case 'out':{u.alt=0;u.gnd=1;if(!want){f.st='in';break}if(!s){f.st='up';break}if(flyTo(u,sx+s.dx*L,sy+s.dy*L,TAXI,dt)<.08){f.st='roll';f.s=0}break}
  case 'roll':{if(!s){f.st='up';break}const tot=L+2.5,k=clamp(f.s/tot,0,1),v=TAXI*.6+(spd-TAXI*.6)*k*k+.4;f.s+=v*dt;u.x=clamp(sx+s.dx*(L-f.s),.5,W-.5);u.y=clamp(sy+s.dy*(L-f.s),.5,H-.5);u.mv=1;faceTo(u,u.x-s.dx,u.y-s.dy);
   u.alt=clamp((f.s-L*.6)/(L*.4+2.5),0,1);u.gnd=u.alt<=0?1:0;if(f.s>=tot){u.alt=1;u.gnd=0;u.fl=null;u.path=null;u.idl=0;return false}break}
  case 'up':{u.gnd=0;u.alt=Math.min(1,(u.alt||0)+dt/1.1);u.mv=1;if(u.alt>=1){u.fl=null;u.path=null;u.idl=0;return false}break}
  default:u.fl=null}
 return true}
/* the strip painted on the ground: packed earth in the Great War, tarmac with markings afterwards */
function stripDraw(cull,showAll){if(!S)return;apronDraw(cull,showAll);for(const b of blds)for(const sk of STK){if(b.type!=='airfield')continue;const s=b[sk];if(!s||!s.n)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const c=PJ(s.x+s.dx*s.n/2+.5,s.y+s.dy*s.n/2+.5,0);if(!cull(c[0],c[1],0))continue;
  const ph=P[b.o]?P[b.o].phase||0:0,tar=ph>=8,m=.07,x0=s.x+(s.dx?0:m),y0=s.y+(s.dy?0:m),x1=s.x+(s.dx?s.n:1-m),y1=s.y+(s.dy?s.n:1-m);
  const quad=(a,bb,cc,d,fill)=>{const p1=PJ(a,bb,0),p2=PJ(cc,bb,0),p3=PJ(cc,d,0),p4=PJ(a,d,0);ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.lineTo(p3[0],p3[1]);ctx.lineTo(p4[0],p4[1]);ctx.closePath();ctx.fill()};
  ctx.globalAlpha=b.built<1?.35+.5*b.built:1;
  quad(x0-.05,y0-.05,x1+.05,y1+.05,tar?'rgba(30,31,34,.55)':'rgba(70,58,36,.35)');quad(x0,y0,x1,y1,tar?'#5d6066':'#a08c62');
  /* along = distance down the strip, across = -.5..+.5 */const bar=(a0,a1,c0,c1,fill)=>{if(s.dx)quad(s.x+a0,s.y+.5+c0,s.x+a1,s.y+.5+c1,fill);else quad(s.x+.5+c0,s.y+a0,s.x+.5+c1,s.y+a1,fill)};
  if(tar){const w='rgba(240,240,232,.9)';bar(.1,s.n-.1,-.4,-.37,w);bar(.1,s.n-.1,.37,.4,w);for(let a=.9;a<s.n-1.1;a+=.8)bar(a,a+.42,-.025,.025,w);for(const e of [.18,s.n-.48])for(let k=-3;k<=3;k++){if(!k)continue;bar(e,e+.3,k*.095-.03,k*.095+.03,w)}
   /* tyre marks where they touch down */bar(s.n*.28,s.n*.5,-.16,-.09,'rgba(20,20,22,.28)');bar(s.n*.28,s.n*.5,.09,.16,'rgba(20,20,22,.28)')}
  else{const w='rgba(245,240,225,.75)';for(const e of [.12,s.n-.3])bar(e,e+.18,-.36,.36,w);bar(.4,s.n-.4,-.14,-.09,'rgba(80,64,40,.3)');bar(.4,s.n-.4,.09,.14,'rgba(80,64,40,.3)')}
  ctx.globalAlpha=1}}

/* apron, taxi links and helipads of a full air base */
function apronDraw(cull,showAll){for(const b of blds){if(b.type!=='airfield'||!b._ap)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const r=b._ap[0],m=b._ap[1],c=PJ(r.x+r.dx*r.n/2+.5,r.y+r.dy*r.n/2+.5,0);if(!cull(c[0],c[1],0))continue;
  const tar=(P[b.o]?P[b.o].phase||0:0)>=8;const quad=(a,bb,cc,d,fill)=>{const p1=PJ(a,bb,0),p2=PJ(cc,bb,0),p3=PJ(cc,d,0),p4=PJ(a,d,0);ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.lineTo(p3[0],p3[1]);ctx.lineTo(p4[0],p4[1]);ctx.closePath();ctx.fill()};
  const rect=(row,k0,k1,fill,in0)=>{const i=in0||0;if(row.dx)quad(row.x+k0,row.y+i,row.x+k1,row.y+1-i,fill);else quad(row.x+i,row.y+k0,row.x+1-i,row.y+k1,fill)};
  ctx.globalAlpha=b.built<1?.35+.5*b.built:1;
  rect(r,0,r.n,tar?'#8d9094':'#a89468');/* taxi links across the median at both ends and the middle */for(const k of [0,(r.n/2)|0,r.n-1])rect(m,k+.15,k+.85,tar?'#7d8085':'#9c885e');
  if(tar){/* yellow taxi line down the apron */rect(r,.2,r.n-.2,'rgba(232,196,60,.85)',.47);
   const sl=airSlots(b);for(const q of sl){if(!q.pad)continue;const p=PJ(q.x,q.y,0);ctx.strokeStyle='rgba(245,245,238,.9)';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(p[0],p[1],15,7.5,0,0,7);ctx.stroke();ctx.fillStyle='rgba(245,245,238,.9)';ctx.fillRect(p[0]-4,p[1]-3.5,1.6,7);ctx.fillRect(p[0]+2.4,p[1]-3.5,1.6,7);ctx.fillRect(p[0]-4,p[1]-.7,8,1.4)}}
  ctx.globalAlpha=1}}

/* The air base is placed as one building: hangars, apron and both runways. AIR_G is the ground in front that comes with it. */
const AIR_G={dx:-4,dy:5,w:13,h:4};
function airGround(x,y){for(let yy=y+AIR_G.dy;yy<y+AIR_G.dy+AIR_G.h;yy++)for(let xx=x+AIR_G.dx;xx<x+AIR_G.dx+AIR_G.w;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)return false;const i=yy*W+xx;if(ter[i]===1||ter[i]===2||ter[i]===4||block[i]||resT[i]||occ[i]||(stripM&&stripM[i])||!explored[i])return false}return true}
/* tapping the apron or a runway selects the base it belongs to */
function airAt(w){if(!stripM)return null;const x=Math.floor(w.x),y=Math.floor(w.y);if(x<0||y<0||x>=W||y>=H)return null;const tag=stripM[y*W+x];if(!tag)return null;return blds.find(b=>b.type==='airfield'&&!b.dead&&(b.id%250)+1===tag&&airTiles(b).includes(y*W+x))||null}

/* an airfield from a save made before the 5x5 base: grow it in place if the ring of ground round it is free */
function airGrow(b){const x=b.x-1,y=b.y-1;if(x<1||y<1||x+5>=W||y+5>=H)return;for(let yy=y;yy<y+5;yy++)for(let xx=x;xx<x+5;xx++){if(xx>=b.x&&xx<b.x+3&&yy>=b.y&&yy<b.y+3)continue;const i=yy*W+xx;if(ter[i]===1||ter[i]===4||block[i]||occ[i]||resT[i])return}stampB(b,false);b.x=x;b.y=y;b.w=b.h=5;b._st=b._st2=null;b._ap=null;stampB(b,true)}
/* ---------- v120: the big update ----------
   State that must survive a save lives in S.v120 (plain data). Hooks into the older code are one-liners that call the
   functions here: v120Hit (hit), v120Fog/v120Los (computeFog), v120Place (canPlace), v120Tick (main loop),
   V120DRAW (render), v120Tap (tap), v120Command (command), v120Act (act), v120Panel/v120UnitBtns (renderPanel),
   v120Kill (kill). The computer's use of all this is in p10zg_ai120.js. */
function V(){const v=S.v120||(S.v120={});for(const k of ['smoke','flare','eyes','plans','calls'])if(!v[k])v[k]=[];for(const k of ['emb','embBy','cd','cb'])if(!v[k])v[k]={};return v}
let aim120=null,queueOn=false,qBusy=0,shiftQ=false;
const dist2=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const bcx=b=>b.x+b.w/2,bcy=b=>b.y+b.h/2;

/* ---- who can do what ---- */
const ARTY={mangonel:0,fieldgun:1,artillery:1,howitzer:1,rocket:1,spg:1,railgun:1};
const GUNSHIP={dreadnought:1,destroyer:1,ironclad:1,shipline:1,cruiser:1,battleship:1};
const AB120={
 smoke:{n:'Smoke screen',ic:'st_hold',cd:40,rng:9,aim:1,d:'Tap a spot within 9 tiles. Smoke hides whoever is inside it from distant fire for 20 seconds.'},
 flare:{n:'Flare',ic:'bell',cd:35,rng:11,aim:1,d:'Tap a spot within 11 tiles. Lights it up for 14 seconds, day or night.'},
 bombard:{n:'Bombard',ic:'amove',cd:30,rng:0,aim:1,d:'Tap a spot. The guns pound that ground for 25 seconds, hitting everything there.'},
 depth:{n:'Depth charges',ic:'st_agg',cd:18,d:'Blasts every enemy submarine within 4 tiles.'},
 setdown:{n:'Set down',ic:'unload',cd:3,d:'Lands the soldiers on the ground below.'}};
function abils120(u){const d=ud(u),t=u.type,out=[];if(u.o<0)return out;
 if(d.lift)out.push('setdown');
 if(d.eng||ARTY[t]||GUNSHIP[t])out.push('smoke');
 if((ARTY[t]||GUNSHIP[t]||d.rail&&d.atk)&&uRng(u)>=8)out.push('bombard');
 if(ARTY[t]||COVER_U[t]||t==='sniper')out.push('flare');
 if(d.sonar||t==='torpboat'||t==='cruiser')out.push('depth');
 return out}
const cd120=(u,k)=>Math.max(0,((u.c120&&u.c120[k])||0)-S.t);
function setCd(u,k){(u.c120||(u.c120={}))[k]=S.t+AB120[k].cd}
function jammed(x,y,o){for(const u of units){const j=ud(u).jam;if(j&&!u.gar&&isEnemy(u.o,o)&&Math.hypot(u.x-x,u.y-y)<j)return true}return false}
const inSmoke=(x,y)=>{const L=S.v120&&S.v120.smoke;if(!L)return false;for(const q of L)if(q.until>S.t&&Math.hypot(q.x-x,q.y-y)<q.r)return true;return false};

/* cast an ability. x,y only for the aimed ones. Returns true if it happened. */
function cast120(u,k,x,y){const A=AB120[k];if(!A||abils120(u).indexOf(k)<0||cd120(u,k)>0||u.gar)return false;const v=V(),me=u.o===0;
 if(A.aim){if(x==null)return false;x=clamp(x,1,W-2);y=clamp(y,1,H-2)}
 if(k==='smoke'||k==='flare'){if(Math.hypot(x-u.x,y-u.y)>A.rng+.5){if(me)toast('Too far: '+A.n.toLowerCase()+' reaches '+A.rng+' tiles.','bad');return false}
  if(k==='smoke'){v.smoke.push({x,y,r:3,until:S.t+20});for(let j=0;j<5;j++)fx.push({k:'smoke',x:x+(Math.random()-.5)*3,y:y+(Math.random()-.5)*3,t:0,life:2.5,s:2})}
  else{v.flare.push({x,y,r:7,until:S.t+14,o:u.o});fx.push({k:'ring',x,y,t:0,life:1.2,c:'#fff3b0'})}
  sfx(k==='smoke'?'thud':'ready',x,y);setCd(u,k);return true}
 if(k==='bombard'){if(peace()){if(me)toast('Ceasefire! No fighting until it ends.','bad');return false}u.bomb={x,y,until:S.t+25,next:0};u.task=null;u.path=null;setCd(u,k);return true}
 if(k==='depth'){if(peace())return false;let n=0;for(const e of units.slice()){if(e.type!=='submarine'||!isEnemy(u.o,e.o)||e.dead)continue;if(Math.hypot(e.x-u.x,e.y-u.y)<4.5){hit(e,240,u.o,u.id);n++}}
  for(let j=0;j<4;j++){const a=j*1.57+Math.random();fx.push({k:'sink',x:u.x+Math.cos(a)*2.4,y:u.y+Math.sin(a)*2.4,t:0,life:1.4,c:'#ffffff'})}sfx('boom',u.x,u.y);setCd(u,k);if(me)toast(n?'Depth charges away: '+n+' submarine'+(n>1?'s':'')+' hit.':'Depth charges away. Nothing down there.',n?'good':'');return true}
 if(k==='setdown'){const ids=(u.cargo||[]).filter(id=>ents.has(id));if(!ids.length){if(me)toast('Nobody aboard.','bad');return false}if(!landSpots(u,1).length){if(me)toast('No open ground below to set down on.','bad');return false}unloadShip(u);setCd(u,k);fx.push({k:'dust',x:u.x,y:u.y,t:0,life:1,s:1.4});return true}
 return false}

/* ---- damage hook: smoke and flame ---- */
function v120Hit(t,d,ao,aid){const a=aid&&ents.get(aid);if(!a)return d;
 if(a.k==='u'&&U[a.type].flame&&t.k==='b'){const D=B[t.type];if(D.arr||D.gar||t.type==='trench'||t.type==='bunker'){d*=3;if(Math.random()<.3)fx.push({k:'smoke',x:bcx(t),y:bcy(t),t:0,life:1.4,s:1.2})}}
 const L=S.v120&&S.v120.smoke;if(L&&L.length){const tx=t.k==='b'?bcx(t):t.x,ty=t.k==='b'?bcy(t):t.y,ax=a.k==='b'?bcx(a):a.x,ay=a.k==='b'?bcy(a):a.y;if(Math.hypot(tx-ax,ty-ay)>2.6&&(inSmoke(tx,ty)||inSmoke(ax,ay)))d*=.3}
 return d}

/* ---- fog: flares, satellite passes, jammed radar ---- */
function v120Fog(mark){const v=S.v120;if(!v)return;for(const q of v.flare||[])if(q.until>S.t&&myTeam(q.o))mark(q.x,q.y,q.r);for(const q of v.eyes||[])if(q.until>S.t&&myTeam(q.o))mark(q.x,q.y,q.r)}
function v120Los(b){const l=B[b.type].los;return b.type==='radar'&&jammed(bcx(b),bcy(b),b.o)?6:l}

/* ---- placement rules for the new buildings ---- */
function v120Place(type,x,y,o){const d=B[type];
 if(d.dam&&ter[y*W+x]!==2)return false;
 if(d.canal){const i=y*W+x;if(ter[i]===1||ter[i]===2||ter[i]===4)return false;if(resT[i])return false;let wet=false;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(ter[j]===1||ter[j]===2)wet=true;const e=occ[j]&&ents.get(occ[j]);if(e&&e.k==='b'&&B[e.type].canal)wet=true}if(!wet)return false}
 if(d.deeponly){for(let yy=y-2;yy<y+d.h+2;yy++)for(let xx=x-2;xx<x+d.w+2;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;if(ter[yy*W+xx]!==1)return false}}
 if(d.smine){for(const b of blds)if(B[b.type].smine&&Math.abs(b.x-x)<2&&Math.abs(b.y-y)<2)return false}
 return true}
function v120Why(type,x,y){const d=B[type];if(d.dam&&ter[y*W+x]!==2)return 'a dam goes on a ford (the pale shallow water you can wade through)';if(d.canal)return 'a canal piece must touch water or another canal piece, on open ground';if(d.deeponly)return 'an oil rig needs open water at least two tiles from any shore';if(d.smine)return 'sea mines need a tile of water between them';return ''}

/* ---- sea mines ---- */
function seaMineTick(){for(const b of blds.slice()){if(!B[b.type].smine||b.built<1||b.dead)continue;const cx=b.x+.5,cy=b.y+.5;let trip=null,sw=null;
  for(const u of units){if(u.gar||u.air||!isEnemy(b.o,u.o))continue;if(!(u.nav||ud(u).amph))continue;const d=Math.hypot(u.x-cx,u.y-cy);if(ud(u).sweep){if(d<5.5){b.rev=b.rev||{};b.rev[u.o]=S.t+12;if(d<3.2)sw=u}continue}if(d<.85){trip=u;break}}
  if(sw&&!trip){b.dug=(b.dug||0)+1;if(b.dug>=8){fx.push({k:'sink',x:cx,y:cy,t:0,life:1.2,c:'#ffffff'});if(sw.o===0)toast('Our minesweeper has cleared a sea mine.','good',{x:cx,y:cy});else if(b.o===0)toast('An enemy minesweeper is clearing our sea mines.','bad',{x:cx,y:cy});kill(b,null,true)}continue}
  if(!trip||peace())continue;for(const u of units.slice()){if(u.gar||u.air||u.dead||!isEnemy(b.o,u.o)||!(u.nav||ud(u).amph))continue;const d=Math.hypot(u.x-cx,u.y-cy);if(d<1.9)hit(u,440*(1-d/2.8),b.o,b.id)}
  fx.push({k:'boom',x:cx,y:cy,t:0,life:.9,s:1.8});fx.push({k:'sink',x:cx,y:cy,t:0,life:1.6,c:'#ffffff'});sfx('boom',cx,cy);if(trip.o===0)toast('Mines! One of our ships has struck a sea mine.','bad',{x:cx,y:cy});else if(b.o===0)toast('An enemy ship struck our sea mine.','good',{x:cx,y:cy});kill(b,null,true)}}

/* ---- bombardment: guns pound a patch of ground ---- */
function shellAt(o,aid,x,y,du,db,r){for(const e of units.slice()){if(e.gar||e.air&&!e.gnd||e.dead||!isEnemy(o,e.o))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<r)hit(e,du*(1-d/(r*1.6)),o,aid)}
 for(const b of blds.slice()){if(b.dead||!isEnemy(o,b.o))continue;const dx=Math.max(b.x-x,0,x-(b.x+b.w)),dy=Math.max(b.y-y,0,y-(b.y+b.h));if(Math.hypot(dx,dy)<r*.7)hit(b,db,o,aid)}
 fx.push({k:'boom',x,y,t:0,life:.8,s:1.5});fx.push({k:'dust',x,y,t:0,life:1,s:1.2});sfx('boom',x,y)}
function bombTick(){for(const u of units){const b=u.bomb;if(!b)continue;if(u.dead||u.gar||S.t>b.until||(u.task&&!u.task.bomb)||peace()){u.bomb=null;if(u.task&&u.task.bomb){u.task=null;u.path=null}continue}
  const d=Math.hypot(b.x-u.x,b.y-u.y),r=uRng(u)+.5;if(d>r){if(!u.task){u.task={k:'move',x:b.x,y:b.y,bomb:1};u.path=null}b.until=Math.max(b.until,S.t+8);continue}
  if(u.task){u.task=null;u.path=null}if(S.t<b.next)continue;const D=ud(u);b.next=S.t+Math.max(1.6,D.rate*.8);faceTo(u,b.x,b.y);u.swing=.3;
  const a=Math.random()*6.283,rr=Math.random()*1.5;shellAt(u.o,u.id,b.x+Math.cos(a)*rr,b.y+Math.sin(a)*rr,uAtk(u)*.9,(uAtk(u)+((D.bon&&D.bon.bld)||0))*.7,1.8);fx.push({k:'smoke',x:u.x,y:u.y,t:0,life:1,s:.8})}}

/* ---- command post: barrage, air strike, satellite ---- */
const CALL={art:{n:'Artillery barrage',cost:{gold:220},cd:75,ph:8,ic:'u_howitzer'},air:{n:'Air strike',cost:{gold:320},cd:110,ph:8,ic:'u_bomber'},sat:{n:'Satellite pass',cost:{gold:250},cd:90,ph:9,ic:'b_radar'}};
function callOk(b,k){const p=P[b.o],C=CALL[k];return b.built>=1&&p.phase>=C.ph&&((V().cd[b.id+k]||0)<=S.t)&&afford(p,C.cost)}
function callIn(b,k,x,y){const p=P[b.o],C=CALL[k],v=V(),me=b.o===0;if(!callOk(b,k))return false;if(k!=='sat'&&peace()){if(me)toast('Ceasefire! No fighting until it ends.','bad');return false}
 if(jammed(x,y,b.o)){if(me)toast('Jammed! An enemy radio jammer is covering that ground.','bad',{x,y});v.cd[b.id+k]=S.t+8;return false}
 pay(p,C.cost);v.cd[b.id+k]=S.t+C.cd;
 if(k==='sat'){v.eyes.push({x,y,r:12,until:S.t+20,o:b.o});if(me)toast('Satellite overhead: we can see the ground there for 20 seconds.','good',{x,y});return true}
 const ang=Math.random()*6.283;v.calls.push({k,o:b.o,x,y,t0:S.t,n:0,ang,src:b.id});
 for(const q of P){if(q.i===b.o||q.ai)continue;if(isEnemy(q.i,b.o)&&vis[(y|0)*W+(x|0)])toast(k==='art'?'Incoming artillery!':'Enemy bombers overhead!','bad',{x,y})}
 if(me)toast(C.n+' called in.','good',{x,y});sfx('ready');return true}
function strikeTick(){const v=V();if(!v.calls.length)return;for(const c of v.calls){const el=S.t-c.t0;
  if(c.k==='art'){const due=Math.floor((el-3)/.5)+1;while(c.n<Math.min(9,due)){c.n++;const a=Math.random()*6.283,r=Math.random()*2.4;shellAt(c.o,c.src,c.x+Math.cos(a)*r,c.y+Math.sin(a)*r,150,280,1.7)}if(c.n>=9)c.done=1}
  else{const due=Math.floor((el-5)/.28)+1;while(c.n<Math.min(6,due)){const f=(c.n-2.5)*1.3;c.n++;shellAt(c.o,c.src,c.x+Math.cos(c.ang)*f,c.y+Math.sin(c.ang)*f,230,420,1.8)}if(el>9)c.done=1}}
 v.calls=v.calls.filter(c=>!c.done)}

/* ---- repair ship and supply truck ---- */
function fixTick(){for(const u of units){const d=ud(u);if(u.gar||u.dead)continue;
  if(d.fixer){let n=0;for(const s of units){if(s===u||!s.nav||s.air||s.gar||isEnemy(u.o,s.o)||Math.hypot(s.x-u.x,s.y-u.y)>5.5)continue;const mx=uMaxHp(s);if(s.hp<mx){s.hp=Math.min(mx,s.hp+mx*.018);n++}}if(n&&S.tick%60<20)fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.7,c:'#7ae87a'})}
  else if(u.type==='wagon'&&P[u.o].phase>=7){for(const s of units){if(s.gar||s.nav||s.air||!isMotor(s.type)||isEnemy(u.o,s.o)||Math.hypot(s.x-u.x,s.y-u.y)>5)continue;const mx=uMaxHp(s);if(s.hp<mx&&S.t-(s.dmgT||-99)>6)s.hp=Math.min(mx,s.hp+mx*.012)}
   /* helicopters and drones overhead top up their tanks */for(const s of units)if(s.air&&isVtol(s)&&s.o===u.o&&s.fuel!=null&&Math.hypot(s.x-u.x,s.y-u.y)<4)s.fuel=Math.max(s.fuel,AIRFUEL[s.type]||s.fuel)}}}

/* ---- transport helicopter ---- */
const canLift=u=>{const t=ud(u).tag;return !u.nav&&!u.air&&(t==='inf'||t==='arc'||t==='vil'||t==='mon'||t==='spy'||ud(u).eng)};
function liftTick(){for(const u of units){if(!u.lift)continue;const h=ents.get(u.lift),t=u.task;if(!h||h.dead||h.o!==u.o||u.gar||(h.cargo||[]).length>=U[h.type].lift||(t&&!t.lift)){if(t&&t.lift){u.task=null;u.path=null}u.lift=0;continue}
  h.idl=0;const d=Math.hypot(h.x-u.x,h.y-u.y);if(d<1.9&&(h.gnd||!h.fl||h.fl.st==='park')){(h.cargo||(h.cargo=[])).push(u.id);u.gar=h.id;u.lift=0;u.task=null;u.path=null;const k=sel.indexOf(u.id);if(k>=0)sel.splice(k,1);if(u.o===0)panelDirty=true;fx.push({k:'ring',x:h.x,y:h.y,t:0,life:.5,c:'#9fd0ff'});continue}
  if(!t||Math.abs(t.x-h.x)>.6||Math.abs(t.y-h.y)>.6){if(!t&&d<3.2&&(u._lw=(u._lw||0)+1)>12){u.lift=0;u._lw=0;continue}u.task={k:'move',x:h.x,y:h.y,lift:h.id};u.path=null}}}

/* ---- recon drone: circles the place it was sent to ---- */
function droneTick(){for(const u of units){if(u.type!=='drone'||u.dead)continue;if(u.gnd||u.fl){if(u.task&&!u.task.orb)u.orb=null;continue}
  if(u.task&&!u.task.orb){u.orb={x:u.task.x,y:u.task.y,a:0};continue}if(!u.orb)continue;const h=airBase(u);if(h&&Math.hypot(u.orb.x-h.x,u.orb.y-h.y)<6){u.orb=null;continue}
  if(!u.task){u.orb.a+=.9;u.task={k:'move',x:clamp(u.orb.x+Math.cos(u.orb.a)*2.6,1,W-2),y:clamp(u.orb.y+Math.sin(u.orb.a)*2.6,1,H-2),orb:1};u.path=null}u.idl=0}}

/* ---- bulldozer ---- */
function dozeTick(){for(const u of units){if(!ud(u).doze||u.gar||u.dead)continue;
  for(const b of blds.slice()){if(b.dead||!isEnemy(u.o,b.o))continue;if(b.type!=='wire'&&b.type!=='trench'&&b.type!=='palisade')continue;if(Math.hypot(bcx(b)-u.x,bcy(b)-u.y)<1.7){hit(b,b.type==='palisade'?220:900,u.o,u.id);fx.push({k:'dust',x:bcx(b),y:bcy(b),t:0,life:.8,s:.9})}}
  /* trees under and just ahead of the blade go down */const mv=u.mv||u.path&&u.path.length;if(!mv&&!(u.task))continue;for(let yy=Math.floor(u.y-.45);yy<=Math.floor(u.y+.45);yy++)for(let xx=Math.floor(u.x-.45);xx<=Math.floor(u.x+.45);xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)continue;const i=yy*W+xx;if(resT[i]===1&&!occ[i]){clearRes(i);if(typeof treeK!=='undefined')treeK[i]=0;fx.push({k:'dust',x:xx+.5,y:yy+.5,t:0,life:.9,s:1.1});groundDirty120=1}}}}
let groundDirty120=0;

/* ---- canals and dams ---- */
function waterChanged(){if(typeof isleFor!=='undefined')isleFor=null;if(typeof landCT!=='undefined')landCT=-99;groundDirty120=1;for(const u of units)if(!u.air)u.path=null}
function canalTick(){for(const b of blds.slice()){if(!B[b.type].canal||b.built<1||b.dead)continue;const i=b.y*W+b.x;kill(b,null,true);ter[i]=1;resT[i]=0;resA[i]=0;if(typeof elevL!=='undefined')elevL[i]=0;
  for(const u of units){if(u.air||u.nav||u.gar||ud(u).amph)continue;if(Math.floor(u.x)===b.x&&Math.floor(u.y)===b.y){const q=spotsNear({x:b.x+.5,y:b.y+.5},1,0)[0];if(q){u.x=q.x;u.y=q.y;u.path=null}}}
  fx.push({k:'sink',x:b.x+.5,y:b.y+.5,t:0,life:1.4,c:'#ffffff'});waterChanged();if(b.o===0)toastOnce('canal','The sea flows into the new canal.',20)}}
function flood120(o,x,y){S.flood=Math.max(S.flood||0,S.t+60);waterChanged();const who=P[o]?P[o].civN:'Someone';toast(o===0?'The sluices are open: every ford is under water for a minute.':'A dam has burst! Every ford is under water for a minute.',o===0?'good':'bad',{x,y});sfx('boom',x,y)}
function damOpen(b){const v=V();if((v.cd[b.id+'dam']||0)>S.t){toast('The reservoir is still filling.','bad');return}v.cd[b.id+'dam']=S.t+180;flood120(b.o,bcx(b),bcy(b))}

/* ---- tunnels ---- */
function tunnelMate(b){const L=blds.filter(q=>q.o===b.o&&B[q.type].tun&&q.built>=1&&!q.dead).sort((a,c)=>a.id-c.id),i=L.indexOf(b);if(i<0)return null;return L[i^1]||null}
function tunnelTick(){for(const u of units){const T=u.tun;if(!T)continue;const t=u.task,b=ents.get(T.id),m=b&&!b.dead&&tunnelMate(b);if(!m||u.gar||(t&&!t.tun)){if(t&&t.tun){u.task=null;u.path=null}u.tun=null;continue}
  const d=Math.hypot(bcx(b)-u.x,bcy(b)-u.y);if(d<1.9||(!t&&d<3)){const q=spotsNear({x:bcx(m),y:bcy(m)},6,0).filter(s=>Math.hypot(s.x-bcx(m),s.y-bcy(m))<5);const s=q[(u.id%Math.max(1,q.length))]||{x:bcx(m),y:bcy(m)+1};fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.7,s:.8});u.x=s.x;u.y=s.y;u.path=null;u.task=null;u.tun=null;fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.7,s:.8});continue}
  if(!t){u.task={k:'move',x:bcx(b),y:bcy(b),tun:b.id};u.path=null}}}

/* ---- amphibious tanks: slower in the water ---- */
const swims=u=>!!ud(u).amph&&ter[(u.y|0)*W+(u.x|0)]===1;

/* ---- refugees ---- */
function v120Kill(e,by,silent){if(e.k!=='b')return;
 if(B[e.type].dam&&!silent&&by!=null)flood120(-1,bcx(e),bcy(e));
 if(e.type==='tc'&&!silent&&by!=null&&by>=0&&by!==e.o&&!S.editor){const hl=landAt(bcx(e),e.y+e.h+.5);let best=null,bd=1e9;for(const b of blds){if(b.type!=='tc'||b.built<1||b.dead||b.o===by||b===e||b.o<0)continue;if(isEnemy(b.o,e.o)&&b.o!==e.o)continue;if(landAt(bcx(b),b.y+b.h+.5)!==hl)continue;const d=Math.hypot(b.x-e.x,b.y-e.y);if(d<bd){bd=d;best=b}}
  if(!best)return;const p=P[best.o],n=Math.min(5,Math.max(0,p.popCap-p.pop));if(n<=0)return;const sp=spotsNear({x:bcx(e),y:bcy(e)},n+4,0);let made=0;for(let k=0;k<n&&k<sp.length;k++){const u=mkUnit('villager',best.o,sp[k].x,sp[k].y);if(!u)continue;u.hp=uMaxHp(u);u.ref=1;u.task={k:'move',x:bcx(best)+(k-2)*.8,y:best.y+best.h+1.2};made++}
  calcPop(p);if(!made)return;if(best.o===0)toast(made+' refugees from the fallen '+(P[e.o]?P[e.o].civN+' ':'')+'town are walking to our town centre. They will work for us.','good',{x:bcx(e),y:bcy(e)});else if(e.o===0)toast('Our people are fleeing to the nearest friendly town.','bad',{x:bcx(e),y:bcy(e)})}}

/* ---- embargo ---- */
function embMul(o){const v=S&&S.v120;if(!v)return 1;let n=0;if(o===0){for(const k in v.embBy)if(v.embBy[k]&&P[k]&&P[k].alive!==false)n++}else if(v.emb[o])n=2;return Math.max(.4,1-.25*n)}
function embargoSet(o,on){const v=V(),p=P[o];if(!p||!p.ai)return;v.emb[o]=on?1:0;if(on){p.ai.op=chatOp(p)-25;if(!v.embBy[o]&&Math.random()<.7){v.embBy[o]=1;toast(p.civN+' answers with an embargo of its own: our traders earn a quarter less.','bad')}}}
function embargoTick(){const v=V();for(const p of P){if(!p.ai||p.i===0||p.alive===false||myTeam(p.i))continue;const op=chatOp(p);if(v.emb[p.i])p.ai.op=Math.max(-100,op-.4);
  if(!v.embBy[p.i]&&op<-55&&P[0].phase>=3&&Math.random()<.15){v.embBy[p.i]=1;toast(p.civN+' has declared an embargo against us: our traders earn a quarter less.','bad')}
  else if(v.embBy[p.i]&&op>-15&&!v.emb[p.i]){v.embBy[p.i]=0;toast(p.civN+' has lifted its embargo.','good')}}}

/* ---- code-breaking ---- */
function cipherTick(){const v=V();const mine=blds.filter(b=>b.type==='cipher'&&b.built>=1&&myTeam(b.o)&&!jammed(bcx(b),bcy(b),b.o));if(!mine.length)return;
 const say=(key,msg,at)=>{if((v.cb[key]||0)>S.t)return;v.cb[key]=S.t+90;toast('Signals: '+msg,'bad',at);if(at)pings.push({x:at.x,y:at.y,t:S.t})};
 for(const p of P){if(!p.ai||p.alive===false||!isEnemy(0,p.i))continue;const ai=p.ai;
  const cog=units.find(u=>u.o===p.i&&u.type==='cog'&&u.fer&&(u.fer.st==='load'||u.fer.st==='ready')&&(u.cargo||[]).length>=4);if(cog&&ai.ferTgt&&ents.get(ai.ferTgt.id)&&myTeam(ents.get(ai.ferTgt.id).o))say(p.i+'f',p.civN+' is loading an invasion fleet.',{x:cog.x,y:cog.y});
  const pl=units.find(u=>u.o===p.i&&(u.type==='transport'||u.type==='theli')&&u.dz&&ents.get(u.dz.id)&&myTeam(ents.get(u.dz.id).o));if(pl)say(p.i+'p',p.civN+' is sending airborne troops at us.',{x:pl.dz.x,y:pl.dz.y});
  let n=0,cx=0,cy=0;for(const id of ai.waves||[]){const u=ents.get(id);if(!u||u.gar||!u.task||u.task.k!=='atk')continue;const t=ents.get(u.task.id);if(t&&myTeam(t.o)){n++;cx+=u.x;cy+=u.y}}if(n>=6)say(p.i+'w',p.civN+' is marching on us with about '+(Math.round(n/5)*5||5)+' units.',{x:cx/n,y:cy/n});
  const silo=blds.find(b=>b.o===p.i&&b.type==='silo'&&b.built>=1&&(b.mT||0)<=S.t+10);if(silo&&afford(p,MSL.cost))say(p.i+'m',p.civN+' has a missile ready to fire.',{x:bcx(silo),y:bcy(silo)})}}

/* ---- building plans: lay it out now, pay when you can ---- */
function planAdd(type,x,y){const v=V();if(v.plans.length>=40){toast('That is enough plans for now (40).','bad');return false}v.plans.push({type,x,y});toast('Planned: '+B[type].n+'. Your villagers start it as soon as you can pay for it.','good');return true}
function planTick(){const v=V();if(!v.plans.length)return;const p=P[0];for(let k=0;k<v.plans.length;k++){const q=v.plans[k],d=B[q.type];if(!d||d.ph>p.phase&&false){v.plans.splice(k--,1);continue}
  if(!canPlace(q.type,q.x,q.y,0,false)){/* something is in the way: wait a while, then give up */q.bad=(q.bad||0)+1;if(q.bad>30){v.plans.splice(k--,1);toast('The planned '+d.n+' was dropped: its ground is no longer free.','bad',{x:q.x+.5,y:q.y+.5})}continue}q.bad=0;
  const c=seaCost(q.type,q.x,q.y);if(!afford(p,c))break;pay(p,c);const b=mkBld(q.type,0,q.x,q.y,false);v.plans.splice(k--,1);
  const ws=units.filter(u=>u.o===0&&canBuild(u)&&!u.gar&&(!u.task||u.task.k==='build')).sort((a,c2)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(c2.x-q.x,c2.y-q.y)).slice(0,2);
  if(!ws.length){const any=units.filter(u=>u.o===0&&canBuild(u)&&!u.gar).sort((a,c2)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(c2.x-q.x,c2.y-q.y))[0];if(any)ws.push(any)}assignBuild(ws,[b.id]);break}}
function planAt(w){const v=S.v120;if(!v||!v.plans)return -1;return v.plans.findIndex(q=>w.x>=q.x&&w.x<q.x+B[q.type].w&&w.y>=q.y&&w.y<q.y+B[q.type].h)}

/* ---- queued orders ---- */
function orderTick(){for(const u of units){if(u.o!==0||!u.oq||!u.oq.length||u.task||u.gar||u.fl&&u.fl.st!=='park')continue;const o=u.oq.shift();const hu=o.hu&&ents.get(o.hu),hb=o.hb&&ents.get(o.hb);if((o.hu&&!hu)||(o.hb&&!hb))continue;
  const pj=PJ(o.x,o.y,0);qBusy=1;try{command([u],{x:o.x,y:o.y,px:pj[0],py:pj[1]},hu&&hu.k==='u'?hu:null,hb||null,hu&&hu.k==='a'?hu:null,'cmd')}finally{qBusy=0}}}

/* ---- the taps and buttons ---- */
/* aimed abilities and call-ins: the next tap on the map is the target */
function v120Tap(w){if(!aim120)return false;const a=aim120;aim120=null;lastSig='';panelDirty=true;
 if(w.x<1||w.y<1||w.x>=W-1||w.y>=H-1){toast('Pick a spot on the map.','bad');return true}
 if(a.call){const b=ents.get(a.id);if(!b||b.o!==0)return true;if(!explored[(w.y|0)*W+(w.x|0)]){toast('Pick a spot you have seen.','bad');return true}if(a.call!=='sat'&&!vis[(w.y|0)*W+(w.x|0)]){toast('The guns need a spotter: pick a spot you can see right now.','bad');return true}callIn(b,a.call,w.x,w.y);return true}
 const us=sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0);let n=0;for(const u of us)if(cast120(u,a.k,w.x,w.y)){n++;if(a.k!=='bombard')break}
 if(n){fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.6,c:'#ffb04a'});if(us[0])voice('atk',us[0])}return true}
function v120Command(mine,w,hu,hb,ha,mode){
 /* board a transport helicopter */
 if(hu&&hu.o===0&&ud(hu).lift&&!mine.includes(hu)){const lu=mine.filter(canLift);if(lu.length){const room=U[hu.type].lift-(hu.cargo||[]).length-units.filter(q=>q.lift===hu.id).length;if(room<=0){toast('The helicopter is full.','bad');return true}lu.slice(0,room).forEach(u=>{u.lift=hu.id;u.task={k:'move',x:hu.x,y:hu.y,lift:hu.id};u.path=null});if(lu.length>room)toast('Only '+room+' fit; the rest stay.','bad');fx.push({k:'ring',x:hu.x,y:hu.y,t:0,life:.6,c:'#9fd0ff'});sfx('ackS');return true}}
 /* walk into a tunnel */
 if(hb&&hb.o===0&&B[hb.type].tun&&hb.built>=1){const lu=mine.filter(canLift);if(lu.length){if(!tunnelMate(hb)){toast('This entrance has no partner yet. Build a second tunnel entrance.','bad');return true}for(const u of lu){u.tun={id:hb.id};u.task={k:'move',x:bcx(hb),y:bcy(hb),tun:hb.id};u.path=null}fx.push({k:'ring',x:bcx(hb),y:bcy(hb),t:0,life:.6,c:'#c9a26a'});sfx('ackS');return true}}
 /* queue the order behind what they are already doing */
 if((queueOn||shiftQ)&&!qBusy){const busy=mine.filter(u=>u.task),free=mine.filter(u=>!u.task);if(!busy.length)return false;for(const u of busy){const q=u.oq||(u.oq=[]);if(q.length<8)q.push({x:w.x,y:w.y,hu:(hu||ha)?(hu||ha).id:0,hb:hb?hb.id:0})}fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.6,c:'#c8a0ff'});sfx('click');if(free.length){qBusy=1;try{command(free,w,hu,hb,ha,mode)}finally{qBusy=0}}return true}
 if(!qBusy)for(const u of mine)if(u.oq)u.oq=null;
 return false}
function safeName(s){return String(s||'').replace(/[<>&"'`]/g,'').trim().slice(0,18)}
function v120Act(v,s){const [k,arg]=v.split('.');const us=s.es.filter(u=>u.k==='u'&&u.o===0),b=s.es.find(e=>e.k==='b');
 if(k==='ab'){const A=AB120[arg];if(!A)return;if(A.aim){aim120=aim120&&aim120.k===arg?null:{k:arg};if(aim120)toast(A.d);lastSig='';return}let n=0,wait=1e9;for(const u of us){if(abils120(u).indexOf(arg)<0)continue;const c=cd120(u,arg);if(c>0){wait=Math.min(wait,c);continue}if(cast120(u,arg))n++}if(!n&&wait<1e9)toast(A.n+' is ready in '+Math.ceil(wait)+' s.','bad');lastSig='';panelDirty=true;return}
 if(k==='queue'){queueOn=!queueOn;toast(queueOn?'Queue on: each order you give is added after the last one. Tap again to turn it off.':'Queue off: a new order replaces the old one.');lastSig='';return}
 if(k==='name'){const u=us[0];if(!u)return;const r=typeof prompt==='function'?prompt('Name this '+ud(u).n.toLowerCase()+' (leave empty to remove the name):',u.nm||''):null;if(r==null)return;u.nm=safeName(r)||undefined;lastSig='';panelDirty=true;return}
 if(k==='call'&&b){if(aim120&&aim120.call===arg){aim120=null;lastSig='';return}const C=CALL[arg];if((V().cd[b.id+arg]||0)>S.t){toast(C.n+' is ready in '+Math.ceil(V().cd[b.id+arg]-S.t)+' s.','bad');return}if(!afford(P[0],C.cost)){toast('Need '+need(P[0],C.cost),'bad');return}aim120={call:arg,id:b.id};toast('Tap the target for the '+C.n.toLowerCase()+'. Tap the button again to cancel.','good');lastSig='';return}
 if(k==='dam'&&b){damOpen(b);lastSig='';return}
 if(k==='noplans'){V().plans=[];toast('Plans cleared.');lastSig='';return}}
/* extra buttons under a unit selection */
function v120UnitBtns(es){let html='',sig='';const ks={};for(const u of es){if(u.k!=='u'||u.o!==0)continue;for(const k of abils120(u)){const r=cd120(u,k);if(!(k in ks)||r<ks[k])ks[k]=r}}
 for(const k in ks){const A=AB120[k],r=ks[k],on=aim120&&aim120.k===k;let sub=r>0?Math.ceil(r)+'s':'Ready';if(k==='setdown'){const h=es.find(u=>ud(u).lift);sub=h?((h.cargo||[]).length+'/'+U[h.type].lift+' aboard'):sub}html+=btn('v120:ab.'+k,A.ic,A.n,null,r<=0,on?'ok':'',sub);sig+=k+(r>0?Math.ceil(r):'')+(on?'!':'')+(k==='setdown'?sub:'')}
 if(es.some(u=>u.k==='u'&&u.o===0)){html+=btn('v120:queue','patrol','Queue orders',null,true,queueOn?'ok':'',queueOn?'on':'off');sig+=queueOn?'Q':'q'}
 if(es.length===1&&es[0].k==='u'&&es[0].o===0&&isMil(es[0])){html+=btn('v120:name','hero',es[0].nm?'Rename':'Name',null,true);sig+='n'+(es[0].nm||'')}
 const np=S.v120&&S.v120.plans?S.v120.plans.length:0;if(np&&es.some(canBuild)){html+=btn('v120:noplans','no','Clear plans',null,true,'',np+' planned');sig+='p'+np}
 if(aim120&&aim120.k)html+=`<div class="hint">${AB120[aim120.k].d}</div>`;
 return [html,sig]}
/* extra buttons under a building */
function v120Panel(b){let html='',sig='';if(b.o!==0||b.built<1)return [html,sig];const v=V();
 if(b.type==='cmdpost'){for(const k of ['art','air','sat']){const C=CALL[k];if(P[0].phase<C.ph){html+=btn('v120:call.'+k,C.ic,C.n,null,false,'',PHASE[C.ph]);continue}const left=Math.max(0,Math.ceil((v.cd[b.id+k]||0)-S.t)),on=aim120&&aim120.call===k,ok=!left&&afford(P[0],C.cost);html+=btn('v120:call.'+k,C.ic,C.n,left?null:C.cost,ok,on?'ok':'',left?left+'s':'');sig+=k+left+(ok?1:0)+(on?'!':'')}
  if(aim120&&aim120.call)html+='<div class="hint">Tap the target on the map.</div>'}
 if(B[b.type].dam){const left=Math.max(0,Math.ceil((v.cd[b.id+'dam']||0)-S.t));html+=btn('v120:dam','unload','Open sluices',null,!left,'',left?left+'s':'Floods fords');sig+='d'+left}
 if(B[b.type].tun){const m=tunnelMate(b);html+=`<div class="hint">${m?'Joined to the entrance '+where(bcx(m),bcy(m))+'. Send foot soldiers here to come out there.':'No partner yet: build a second entrance.'}</div>`;sig+=m?m.id:'x'}
 return [html,sig]}

/* ---- per-tick driver ---- */
function v120Tick(){if(!S||S.editor)return;const v=V(),t=S.t;
 if(v.smoke.length)v.smoke=v.smoke.filter(q=>q.until>t);if(v.flare.length)v.flare=v.flare.filter(q=>q.until>t);if(v.eyes.length)v.eyes=v.eyes.filter(q=>q.until>t);
 seaMineTick();bombTick();strikeTick();if(S.tick%4===2){dozeTick();liftTick();tunnelTick()}
 if(S.tick%20===2){fixTick();droneTick();canalTick();planTick();orderTick();
  if(groundDirty120&&S.tick%100===2){groundDirty120=0;if(typeof renderGround==='function')renderGround(S.seed)}
  if(sel.length&&sel.some(id=>{const u=ents.get(id);return u&&u.c120}))panelDirty=true;if(sel.length===1){const b=ents.get(sel[0]);if(b&&b.k==='b'&&(b.type==='cmdpost'||B[b.type].dam))panelDirty=true}}
 if(S.tick%100===6){cipherTick();embargoTick()}
 if(S.tick%40===14&&typeof ai120==='function')ai120()}

/* ---- drawing ---- */
function V120GROUND(cull,showAll){const v=S&&S.v120;
 for(const b of blds){if(!B[b.type].canal)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const c=PJ(b.x+.5,b.y+.5,0);if(!cull(c[0],c[1],0))continue;footprint(ctx,b.x,b.y,1,1);ctx.fillStyle='rgba(70,52,30,'+(.35+.4*b.built)+')';ctx.fill();ctx.strokeStyle='rgba(120,180,220,.8)';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.stroke();ctx.setLineDash([])}
 if(v&&v.plans&&v.plans.length&&!S.spectate){for(const q of v.plans){const d=B[q.type];if(!d)continue;const c=PJ(q.x+d.w/2,q.y+d.h/2,0);if(!cull(c[0],c[1],0))continue;footprint(ctx,q.x,q.y,d.w,d.h);ctx.fillStyle='rgba(120,170,255,.16)';ctx.fill();ctx.strokeStyle='rgba(150,195,255,.95)';ctx.lineWidth=1.3;ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(225,238,255,.95)';ctx.font='600 9px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(d.n,c[0],c[1]+3)}ctx.textAlign='left'}}
function V120DRAW(cull){const v=S&&S.v120;if(!v)return;const T=performance.now()/1000;
 for(const q of v.smoke||[]){const c=PJ(q.x,q.y,0);if(!cull(c[0],c[1],40))continue;const left=q.until-S.t,al=Math.min(1,left/3)*.5;for(let k=0;k<9;k++){const a=k*.7+T*.12,r=(k%3)*q.r*.33*HW/1.2,px=c[0]+Math.cos(a)*r*1.3,py=c[1]+Math.sin(a)*r*.65-10-(k%4)*5;const g=ctx.createRadialGradient(px,py,2,px,py,30+k*2);g.addColorStop(0,'rgba(225,225,220,'+al+')');g.addColorStop(1,'rgba(225,225,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(px,py,32+k*2,0,7);ctx.fill()}}
 for(const q of v.flare||[]){if(!myTeam(q.o)&&!vis[(q.y|0)*W+(q.x|0)])continue;const left=q.until-S.t,c=PJ(q.x,q.y,60+left*4);if(!cull(c[0],c[1],80))continue;const g=ctx.createRadialGradient(c[0],c[1],1,c[0],c[1],26);g.addColorStop(0,'rgba(255,250,220,.95)');g.addColorStop(.3,'rgba(255,230,140,.5)');g.addColorStop(1,'rgba(255,230,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(c[0],c[1],26,0,7);ctx.fill();const gp=PJ(q.x,q.y,0);ctx.fillStyle='rgba(255,240,170,'+(.06+.03*Math.sin(T*9))+')';ctx.beginPath();ctx.ellipse(gp[0],gp[1],q.r*HW*.9,q.r*HH*.9,0,0,7);ctx.fill()}
 for(const q of v.eyes||[]){if(!myTeam(q.o))continue;const c=PJ(q.x,q.y,0);ctx.strokeStyle='rgba(120,220,255,'+(.35+.2*Math.sin(T*4))+')';ctx.lineWidth=1.2;ctx.setLineDash([8,6]);ctx.beginPath();ctx.ellipse(c[0],c[1],q.r*HW*.95,q.r*HH*.95,0,0,7);ctx.stroke();ctx.setLineDash([])}
 for(const c of v.calls||[]){const el=S.t-c.t0,p=PJ(c.x,c.y,0);if(myTeam(c.o)||vis[(c.y|0)*W+(c.x|0)]){ctx.strokeStyle='rgba(255,90,60,'+(.5+.3*Math.sin(T*10))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p[0],p[1],2.6*HW*.8,2.6*HH*.8,0,0,7);ctx.stroke()}
  if(c.k==='air'&&el>2.5&&el<9){/* the bombers cross the target */const f=(el-5.6)*7,x=c.x+Math.cos(c.ang)*f,y=c.y+Math.sin(c.ang)*f;for(const off of [-1.1,0,1.1]){const ox=x-Math.sin(c.ang)*off-Math.cos(c.ang)*Math.abs(off)*.8,oy=y+Math.cos(c.ang)*off-Math.sin(c.ang)*Math.abs(off)*.8;const s=PJ(ox,oy,0),a=PJ(ox,oy,95),h=PJ(ox+Math.cos(c.ang),oy+Math.sin(c.ang),95),an=Math.atan2(h[1]-a[1],h[0]-a[0]);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(s[0],s[1],13,5,an,0,7);ctx.fill();ctx.save();ctx.translate(a[0],a[1]);ctx.rotate(an);ctx.fillStyle='#4c5348';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-10,-2.4);ctx.lineTo(-13,0);ctx.lineTo(-10,2.4);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(3,0);ctx.lineTo(-3,-15);ctx.lineTo(-6,-15);ctx.lineTo(-3,0);ctx.lineTo(-6,15);ctx.lineTo(-3,15);ctx.closePath();ctx.fill();ctx.restore()}}}
 /* queued orders of the selected units */
 if(!S.spectate)for(const id of sel){const u=ents.get(id);if(!u||u.k!=='u'||u.o!==0||!u.oq||!u.oq.length)continue;let prev=PJ(u.task&&u.task.x!=null?u.task.x:u.x,u.task&&u.task.y!=null?u.task.y:u.y,0);ctx.strokeStyle='rgba(200,160,255,.7)';ctx.lineWidth=1;ctx.setLineDash([4,4]);u.oq.forEach((o,k)=>{const p=PJ(o.x,o.y,0);ctx.beginPath();ctx.moveTo(prev[0],prev[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(200,160,255,.95)';ctx.beginPath();ctx.arc(p[0],p[1],5,0,7);ctx.fill();ctx.fillStyle='#22123a';ctx.font='700 7px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(k+1,p[0],p[1]+2.5);ctx.setLineDash([4,4]);prev=p});ctx.setLineDash([]);ctx.textAlign='left'}}

/* ---- save file backup ---- */
function backupSave(){const out={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('boc')===0)out[k]=localStorage.getItem(k)}}catch(e){toast('Could not read the saved games.','bad');return}
 const blob=new Blob([JSON.stringify({app:'battle-of-the-crowns',v:1,when:Date.now(),data:out})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);const d=new Date();a.download='battle-of-the-crowns-backup-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Backup file saved to your downloads ('+Object.keys(out).length+' items).','good')}
function backupApply(txt){let d;try{d=JSON.parse(txt)}catch(e){return 'That file is not a Battle of the Crowns backup.'}if(!d||d.app!=='battle-of-the-crowns'||!d.data||typeof d.data!=='object')return 'That file is not a Battle of the Crowns backup.';const ks=Object.keys(d.data).filter(k=>k.indexOf('boc')===0&&typeof d.data[k]==='string');if(!ks.length)return 'That backup is empty.';
 try{for(const k of ks)localStorage.setItem(k,d.data[k])}catch(e){return 'Not enough space on this device to restore everything.'}return ''}
function backupLoad(){const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{if(typeof confirm==='function'&&!confirm('Restore this backup? It replaces the saved games, campaign progress and settings on this device.'))return;const err=backupApply(String(r.result));if(err){toast(err,'bad');return}toast('Backup restored. Reloading…','good');setTimeout(()=>location.reload(),900)};r.readAsText(f)};inp.click()}
function backupRow(){return '<h3>Backup</h3><div class="row"><button class="big alt" id="bkSave">Save backup file</button><button class="big alt" id="bkLoad">Restore from file</button></div><p class="sub">Saved games, campaign stars, medals and settings live only in this browser. A backup file keeps them safe and lets you move them to another phone or computer.</p>'}
function backupWire(){const a=$('#bkSave'),b=$('#bkLoad');if(a)a.onclick=backupSave;if(b)b.onclick=backupLoad}
/* computer players and the v120 features (filled in below) */

/* ---------- game setup ---------- */
const STARTRES={low:{food:200,wood:200,stone:100,gold:100},std:{food:300,wood:300,stone:200,gold:200},high:{food:1000,wood:1000,stone:1000,gold:1000}};
function newPlayer(i,civ,rl){const p={i,civ,civN:CIVS[civ].n,style:CIVS[civ].style,res:Object.assign({iron:0,horse:0,oil:0},STARTRES[rl]||STARTRES.std),phase:0,techs:[],m:null,pop:0,popCap:0,ai:null,bell:false,hero:0,alive:true,barter:{food:100,wood:100,stone:100},st:{trained:0,kills:0,lost:0,razed:0,gath:0,captured:0}};recomputeMods(p);return p}
function newGame(o,demo){const seed=o.seed!=null?o.seed:(Math.random()*1e9)|0;units=[];blds=[];animals=[];ents=new Map();projs=[];fx=[];rubble=[];sel=[];placing=null;cmdMode=null;pings=[];uC.clear();lastSig='';
 applyColors(o);const nAl=demo?0:Math.min(2,o.allies||0);const nRv=Math.max(1,Math.min(3-nAl,o.rivals||1));const np=1+nAl+nRv;S={t:0,tick:0,nid:1,seed,speed:1.5,diff:o.diff,peace:(o.peace||0)*60,vmode:demo?'conquest':(o.vmode||(o.wonder?'wonder':'conquest')),demo:!!demo,hist:[],tut:!!o.tut,popMax:o.pop||200,size:o.size,opts:o};
 const civs=[o.civ];const pool=CKEYS.filter(k=>k!==o.civ);for(let i=1;i<np;i++){const want=o.rcivs&&o.rcivs[i-1];const wi=want?pool.indexOf(want):-1;civs.push(pool.splice(wi>=0?wi:Math.floor(Math.random()*pool.length),1)[0])}
 P=civs.map((c,i)=>newPlayer(i,c,o.res));for(const p of P)p.team=nAl?(p.i<=nAl?0:1):p.i;S.allies=nAl;S.rivals=nRv;for(let i=1;i<np;i++)aiInit(P[i],o.diff);if(demo)aiInit(P[0],1);
 const mt=o.map==='random'?MKEYS[Math.floor(Math.random()*MKEYS.length)]:o.map;S.mapType=mt;
 const starts=genMap(seed,mt,o.size,np);rnd=Math.random;/* deep:1 (sea chapters): no sandbars, so the crossing really needs ships */if(o.deep)for(let i=0;i<N;i++)if(ter[i]===2){ter[i]=1;resT[i]=0;resA[i]=0}
 starts.forEach((s,i)=>{const tc=mkBld('tc',i,s[0],s[1],true);const nv=5+P[i].m.extraVil;for(let k=0;k<nv;k++){const p=freeAround(tc);mkUnit('villager',i,p.x,p.y)}for(let k=0;k<2;k++){const p=freeAround(tc);mkUnit('spear',i,p.x,p.y)}const p=freeAround(tc);mkUnit('scout',i,p.x,p.y);calcPop(P[i])});
 if(o.startAge>0){for(const p of P){const k=p.phase=Math.max(0,Math.min(PHASE.length-1,o.startAge|0));recomputeMods(p);p.res.food+=k*300;p.res.wood+=k*300;p.res.gold+=k*300;p.res.stone+=k*150;if(k>=7)p.res.oil=150;eraShift(p)}for(const b of blds)b.hp=bMaxHp(b);for(const u of units)u.hp=uMaxHp(u)}
 if(o.quick&&!demo){for(const p of P)quickTown(p);for(const b of blds)b.hp=bMaxHp(b)}
if(mt==='fortress')for(const tc of blds.filter(b=>b.type==='tc'))fortressWalls(tc);S.wonderWin=S.vmode==='wonder';setupMode(starts);if(o.wild!==false)placeSites(starts);
 computeTerritory();renderGround(seed);computeFog();const tc=blds.find(b=>b.o===0);cam.z=Math.min(VW,VH)<500?(VW>VH?.62:.78):1;centerOn(tc.x+2,tc.y+3);makeIcons(P[0].style);setupHudIcons()}
function setupHudIcons(){for(const r of R4)$('#r-'+r+' img').src=ICON[r];for(const r of STRAT){ICON[r]=ICON[r]||stratIcon(r);const im=$('#r-'+r+' img');if(im)im.src=ICON[r]}$('#r-pop img').src=ICON.pop;$('#bIdle img').src=ICON.u_villager;$('#bArmy img').src=ICON.army;$('#bBox img').src=ICON.box;$('#bHome img').src=ICON.b_tc}
const enc=a=>{let s='';for(let i=0;i<a.length;i++)s+=a[i].toString(36);return s};
// positions are saved to 2 decimals, but never rounded up into the next tile (27.996 -> 27.99, not 28.00, which may be a wall or building)
function sv2(v){const r=+v.toFixed(2);return Math.floor(r)===Math.floor(v)?r:Math.floor(v)+.99}
function save(key='boc-save2'){if(!running||!S||S.editor)return false;try{const data={v:2,meta:{civ:P[0].civN,map:(MAPS[S.mapType]||{}).n||S.mapType||'',t:Math.floor(S.t),when:Date.now(),phase:PHASE[P[0].phase]},S:Object.assign({},S),W,H,
 P:P.map(p=>({i:p.i,civ:p.civ,res:p.res,phase:p.phase,techs:p.techs,bell:p.bell,autoRep:p.autoRep,king:p.king,prisoners:p.prisoners,faith:p.faith,unrest:p.unrest,wed:p.wed,team:p.team,upg:p.upg,st:p.st,barter:p.barter,hero:p.hero,alive:p.alive,ai:p.ai?Object.assign({},p.ai,{waves:[...p.ai.waves]}):null})),
 U:units.map(u=>({id:u.id,type:u.type,o:u.o,x:sv2(u.x),y:sv2(u.y),hp:u.hp,carry:u.carry,ct:u.ct,gar:u.gar,cargo:u.cargo,face:u.face,task:u.task,xp:u.xp,rank:u.rank,hungry:u.hungry,spyCd:u.spyCd,exposed:u.exposed,ab:u.ab,abCd:u.abCd,abCd2:u.abCd2,insp:u.insp,kills:u.kills,vn:u.vn,ve:u.ve,stance:u.stance,home:u.home,fuel:u.fuel,back:u.back,nm:u.nm,oq:u.oq,c120:u.c120,orb:u.orb,bomb:u.bomb,ref:u.ref,lift:u.lift,tun:u.tun})),
 B:blds.map(b=>({id:b.id,type:b.type,o:b.o,x:b.x,y:b.y,hp:b.hp,built:b.built,queue:b.queue,rally:b.rally,gar:b.gar,started:b.started,cp:b.cp,slots:b.slots,wonderT:b.wonderT,locked:b.locked,g3:B[b.type].gate?1:undefined,lvl:b.lvl,upgT:b.upgT,burn:b.burn,a5:b.type==='airfield'&&b.w===5?1:undefined})),
 A:animals.map(a=>({id:a.id,type:a.type,o:a.o,x:sv2(a.x),y:sv2(a.y),hp:a.hp,food:a.food,carc:a.carc,hx:a.hx,hy:a.hy})),
 ter:enc(ter),el:enc(elevL),cl:enc(cliffM),rt:enc(resT),tk:enc(treeK),ex:enc(explored),ra:Array.from(resA,v=>Math.round(v)),cam:{x:cam.x,y:cam.y,z:cam.z}};
 localStorage.setItem(key,JSON.stringify(data));return true}catch(e){if(key!=='boc-save2')toast('Not enough space on this phone to save there.','bad');return false}}
function hasSave(){try{return !!localStorage.getItem('boc-save2')}catch(e){return false}}
function load(key='boc-save2'){let d;try{d=JSON.parse(localStorage.getItem(key))}catch(e){return false}if(!d||d.v!==2)return false;
 applyColors(d.S.opts);alloc(d.W,d.H);units=[];blds=[];animals=[];ents=new Map();projs=[];fx=[];rubble=[];sel=[];placing=null;cmdMode=null;pings=[];uC.clear();lastSig='';S=Object.assign({},d.S);
 P=d.P.map(q=>{const p=newPlayer(q.i,q.civ,'std');Object.assign(p,{res:Object.assign({iron:0,horse:0,oil:0},q.res),phase:q.phase,techs:q.techs,bell:q.bell,autoRep:q.autoRep,king:q.king,team:q.team,upg:q.upg,st:q.st,barter:q.barter,hero:q.hero,alive:q.alive,prisoners:q.prisoners,faith:q.faith||0,unrest:q.unrest||0,wed:q.wed});if(q.ai)p.ai=Object.assign({},q.ai,{waves:new Set(q.ai.waves)});recomputeMods(p);civEra(p);return p});
 for(let i=0;i<N;i++){if(d.el){elevL[i]=+d.el[i];cliffM[i]=+d.cl[i]}ter[i]=parseInt(d.ter[i],36);resT[i]=parseInt(d.rt[i],36);treeK[i]=parseInt(d.tk[i],36);explored[i]=+d.ex[i];resA[i]=d.ra[i];if(resT[i]===7){resT[i]=0;resA[i]=0}block[i]=resT[i]?1:0}
 const oldG=[],oldA=[];for(const q of d.B){const b=Object.assign({k:'b',w:B[q.type].w,h:B[q.type].h,cd:Math.random(),dmgT:0},q);if(B[b.type].gate&&!b.g3){b.w=b.h=1;oldG.push(b)}if(b.type==='airfield'&&!b.a5){b.w=b.h=3;oldA.push(b)}blds.push(b);ents.set(b.id,b);stampB(b,true)}gateFix(oldG);for(const b of oldA)airGrow(b);
 for(const q of d.U){const u=Object.assign({k:'u',path:null,cd:0,an:0,th:Math.random(),rp:0,r:RAD[U[q.type].tag]||.3,swing:0,work:0,nav:U[q.type].nav?1:0,air:U[q.type].air?1:0,aura:null},q);units.push(u);ents.set(u.id,u)}
 for(const q of d.A){const a=Object.assign({k:'a',face:1,an:0,path:null,cd:0,th:1,r:.32,fl:0},q);animals.push(a);ents.set(a.id,a)}
 for(const p of P)calcPop(p);computeTerritory();renderGround(S.seed);computeFog();Object.assign(cam,d.cam);clampCam();makeIcons(P[0].style);setupHudIcons();return true}

/* ---------- loop ---------- */
let last=performance.now(),acc=0,uiT=0,miniT=0;
function updAuras(){for(const u of units)u.aura=null;for(const p of P){const h=p.hero&&ents.get(p.hero);if(!h||h.gar)continue;const k=ud(h).hero;for(const u of units){if(u.o!==p.i||u===h||u.gar||!isMil(u))continue;if(Math.hypot(u.x-h.x,u.y-h.y)<=7)u.aura=k}}}
function tick(){S.t+=DT;S.tick++;pathBudget=0;
 for(const b of blds.slice())if(!b.dead)updBld(b,DT);
 for(const u of units.slice())if(!u.dead){const ox=u.x,oy=u.y;u.work=0;updUnit(u,DT);if(u.work&&u.o===0)workSfx(u);else if(u.mv&&u.o===0&&!u.nav)stepSfx(u);const mv=Math.abs(u.x-ox)+Math.abs(u.y-oy);u.chg=mv>.001?Math.min(12,(u.chg||0)+mv):Math.max(0,(u.chg||0)-DT*2)}
 for(const a of animals.slice())if(!a.dead)updAnimal(a,DT);
 if(roadDirty)roadSync();cargoFollow();
 if(S.tick%2===0)separate();
 if(S.tick%20===3){v102Tick();chatTick();airfieldTick();eraTick();hillTick();relicTick();moraleTick();weatherTick();wildTick();spectTick();iceTick();siegeTick();afterTick();wxEventTick();routTick();upgTick();faithTick();sandboxTick();tournTick();if(S.tick%100===43)unrestTick();if(S.tick%200===123)marriageTick();if(S.tick%400===201)prisonAITick();if(S.tick%100===63)supplyTick();if(S.tick%600===301)aiSpyTick();if(!S.court&&!S.editor&&!S.spectate)courtInit();battleTick();eventTick();eventEffects();courtTick();if(S.tick%100===7)adviseTick();if(S.tick%200===3)dipTick()}if(S.tick%40===9)seaTradeTick();if(S.tick%10===5)wolfTick();if(S.tick%20===13)ferryTick();if(S.tick%10===0)abilTick();if(S.tick%4===2)v120Tick();if(S.tick%20===7)oilTick(DT*20);if(S.tick%200===31)for(const q of P)if(q.barter)for(const r in q.barter)q.barter[r]+=(100-q.barter[r])*.02;if(S.tick%100===13)for(const q of P)if(q.alive===false&&q.i!==0)for(const u of units.slice())if(u.o===q.i&&!u.dead)kill(u,null,true);if(S.tick%4===1)mineTick();if(S.tick%40===21){aiSiegeTick();tauntTick()}if(S.tick%600===37)stratAITick();if(S.tick%600===0)histTick();if(S.tick%40===0)achTick();
 if(S.tick%20===7)for(const p of P)if(p.alive)autoRepair(p);
 if(S.tick%20===11)freeTick();
 for(const p of projs){p.t+=DT;if(p.t>=p.dur){const t=ents.get(p.tid);if(p.boom)sfx('boom',p.tx,p.ty);if(p.boom)fx.push({k:'boom',x:p.tx,y:p.ty,t:0,life:.55+p.boom*.15,s:p.boom,air:t&&t.air?1:0});if(t&&!t.dead&&!(t.k==='u'&&t.gar)){hit(t,p.d,p.o,p.aid);if(p.kind==='rock'||p.kind==='ball')impact(p.tx,p.ty,t.k==='b'?3:1.5,t.k==='b'?5:0,t.k==='b'?debCol(t):DEBC_STONE,t.o===0&&t.k==='b'?18:0)}
   if(p.splash){for(const u of units){if(u.gar||!isEnemy(p.o,u.o)||u===t)continue;if(Math.hypot(u.x-p.tx,u.y-p.ty)<p.splash)hit(u,p.d*.6,p.o,p.aid)}fx.push({k:'dust',x:p.tx,y:p.ty,t:0,life:.8,s:.5})}p.done=1}
  else{const t=ents.get(p.tid);if(t&&!t.gar){const c=ec(t);p.tx=c.x;p.ty=c.y}}}
 projs=projs.filter(p=>!p.done);for(const f of fx)f.t+=DT;fx=fx.filter(f=>f.t<f.life);for(const r of rubble)r.t+=DT;rubble=rubble.filter(r=>r.t<600);
 if(S.tick%5===0)computeFog();
 if(S.tick%20===0){updAuras();for(const p of P){calcPop(p);if(p.ai&&p.alive)aiTick(p)}if(!storyTick())checkEnd();if(S.peace&&Math.abs(S.t-S.peace)<.6)toast('The ceasefire is over. War begins!','bad')}
 if(terrDirty&&S.tick%10===0)computeTerritory();
 if(S.tick%600===0)save()}
function defeat(p){p.alive=false;if(p.i!==0&&!S.spectate)chron(`The ${p.civN} were defeated${isEnemy(0,p.i)?'':', though they were our allies'}.`,true);for(const u of units.slice())if(u.o===p.i)kill(u,null,true);for(const b of blds.slice())if(b.o===p.i)kill(b,null,true);if(p.i!==0)toast(p.civN+' has been defeated!','good')}
function checkEnd(){if(!running)return;for(const p of P){if(!p.alive)continue;const alive=!modeDefeat(p)&&(blds.some(b=>b.o===p.i&&(b.type==='tc'||b.type==='castle'||b.type==='wonder')&&b.built>=1)||units.some(u=>u.o===p.i&&canBuild(u)));if(!alive){if(p.i===0&&!S.spectate&&!S.hot){endGame(false,modeDefeat(p)?(vmode()==='regicide'?'Your king is dead.':'Your last castle has fallen.'):undefined);return}defeat(p);if(myTeam(p.i))toast('Your ally '+p.civN+' has fallen!','bad')}}
 if(S.hot&&hotEnd())return;
 if(!S.spectate&&P.filter(p=>p.i!==0&&!myTeam(p.i)).every(p=>!p.alive)){const ch=S.mission&&typeof CAMP2!=='undefined'&&CAMP.concat(CAMP2).find(c=>c.id===S.mission.id);endGame(true,ch?ch.outro:S.allies?'You and your allies stand victorious.':undefined);return}
 launchTick();if(S.wonderWin)for(const b of blds){if(b.type==='wonder'&&b.built>=1&&S.t-b.wonderT>=600+(P[b.o].phase>=8?LIFT:0)&&P[b.o].alive){endGame(myTeam(b.o),P[b.o].phase>=8?(b.o===0?'Your rocket has reached orbit. The space race, and the crown, are yours.':'The '+P[b.o].civN+' won the space race.'):b.o===0?'Your Wonder stood for ten years. The crown is yours.':P[b.o].civN+' held their Wonder for ten years.');return}}}
function endGame(win,msg){recordGame(win);if(!S.spectate)chron(win?`Victory! ${courtTitle()||'Our ruler'} triumphed${msg?': '+msg:'.'}`:`Our realm fell${msg?': '+msg:'.'}`,true);sfx(win?'win':'lose');histTick();achEnd(win);running=false;try{localStorage.removeItem('boc-save2')}catch(e){}$('#hud').hidden=true;$('#end').hidden=false;$('#endTitle').textContent=(win?'Victory':'Defeat')+(PROF.name?' for '+PROF.name:'');
 $('#endSub').textContent=msg||(win?'Every rival crown has fallen.':'Your town has fallen. Rebuild and try again.');const t=Math.floor(S.t);
 const rows=[['',...P.map(p=>p.i===0?(PROF.name||'You'):(myTeam(p.i)?'Ally: ':'')+p.civN)],['Civilization',...P.map(p=>p.civN)],['Leader',...P.map(p=>p.ai&&LEADERS[p.civ]?leaderName(p):'—')],['Play style',...P.map(p=>p.ai?(AIPERS[p.ai.pers]||AIPERS.balanced).n:'—')],['Units trained',...P.map(p=>p.st.trained)],['Units killed',...P.map(p=>p.st.kills)],['Units lost',...P.map(p=>p.st.lost)],['Buildings razed',...P.map(p=>p.st.razed)],['Buildings captured',...P.map(p=>p.st.captured||0)],['Resources gathered',...P.map(p=>Math.floor(p.st.gath))],['Phase',...P.map(p=>PHASE[p.phase])],['Relics held',...P.map(p=>(S.relics||[]).filter(r=>{const b=r.t&&ents.get(r.t);return b&&b.o===p.i}).length)]];
 $('#endStats').innerHTML=`<tr><td colspan="${P.length+1}">Game time ${Math.floor(t/60)} min</td></tr>`+rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');setTimeout(drawChart,50);endHook(win);reportHook(win)}
function frame(now){const dt=Math.min(.25,(now-last)/1000);last=now;sprNew=0;folkUpdate(dt*(S&&S.speed||1));debUpdate(dt);hotTick(dt);
 if(running&&!paused){acc+=dt*S.speed;let n=0;const maxT=S.speed>1?8:4;while(acc>=DT&&n<maxT){tick();acc-=DT;n++;if(!running)break}if(n>=maxT)acc=Math.min(acc,DT)}
 else if(!running&&S){cam.x+=dt*16;cam.y+=dt*5;if(cam.x>W*HW*.55)cam.x=-H*HW*.55;if(cam.y>(W+H)*HH*.75)cam.y=(W+H)*HH*.2}
 keyPan(dt);adaptRes(dt);edTick();render();
 if(running){uiT+=dt;miniT+=dt;if(panelDirty||uiT>.25){uiT=0;panelDirty=false;renderPanel();updTop()}if(miniT>.35){miniT=0;drawMini();updGroups();updAlert();setSpeedLbl()}}
 requestAnimationFrame(frame)}

/* ---------- screens ---------- */
const SETUP={hot:1,hotT:60,civ:'english',map:'mainland',size:'m',rivals:1,allies:0,diff:1,peace:0,wonder:1,vmode:'wonder',res:'std',pop:200,color:'blue',roof:'auto',seasons:1,startAge:0,reveal:0,nofog:0};
try{Object.assign(SETUP,JSON.parse(localStorage.getItem('boc-setup')||'{}'))}catch(e){}
if(!CIVS[SETUP.civ])SETUP.civ='english';
function segUI(id,opts,key){const el=$('#'+id);el.innerHTML=opts.map(([v,l])=>`<button data-v="${v}" class="${String(SETUP[key])===String(v)?'on':''}">${l}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;SETUP[key]=isNaN(+v)?v:+v;el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));saveSetup();updSetupInfo()}}
function saveSetup(){try{localStorage.setItem('boc-setup',JSON.stringify(SETUP))}catch(e){}}
function updSetupInfo(){const c=CIVS[SETUP.civ];$('#civinfo').innerHTML=`<b>${c.n}</b>: ${c.bonus} Unique unit: <b>${U[c.uu].n}</b>. Hero: <b>${U[c.hero].n}</b>.`;$('#mapinfo').textContent=SETUP.map==='random'?'A surprise map type.':MAPS[SETUP.map].d}
function buildTitle(){const el=$('#civs');el.innerHTML=CKEYS.map(k=>{const c=CIVS[k];const sp=bSprite('house',c.style,0,2,undefined,k);const ic=iconCanvas(g=>{const w=sp.width/sp.sc,h=sp.height/sp.sc,s=Math.min(52/w,52/h);g.drawImage(sp,32-w*s/2,34-h*s/2,w*s,h*s)});return`<button data-c="${k}" class="${k===SETUP.civ?'on':''}"><img src="${ic}" alt="">${c.n}</button>`}).join('');
 el.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;SETUP.civ=b.dataset.c;el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));saveSetup();updSetupInfo()};
 regMaps();segUI('mapType',[...MKEYS.map(k=>[k,MAPS[k].n]),...Object.keys(MAPS).filter(k=>k.startsWith('custom:')).map(k=>[k,MAPS[k].n]),['random','Random']],'map');segUI('mapSize',[['s','Small'],['m','Medium'],['l','Large']],'size');segUI('rivals',[[1,'1'],[2,'2'],[3,'3']],'rivals');segUI('allies',[[0,'None'],[1,'1 ally'],[2,'2 allies']],'allies');
 segUI('diff',[[0,'Easy'],[1,'Normal'],[2,'Hard'],[3,'Brutal']],'diff');segUI('peace',[[0,'None'],[5,'5 min'],[10,'10 min'],[15,'15 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,'1 hour'],[90,'90 min']],'peace');segUI('victory',Object.entries(VMODES),'vmode');
 segUI('startRes',[['low','Low'],['std','Standard'],['high','High']],'res');segUI('popLim',[[100,'100'],[200,'200'],[300,'300']],'pop');segUI('pcolor',Object.keys(COLORS).map(k=>[k,`<i class="sw" style="background:${COLORS[k]}"></i>${k[0].toUpperCase()+k.slice(1)}`]),'color');segUI('proof',[['auto','By style'],['red','Red tile'],['blue','Blue slate'],['green','Copper green'],['slate','Grey slate'],['gold','Gold tile'],['black','Black slate']],'roof');segUI('seasons',[[1,'On'],[0,'Off']],'seasons');segUI('startAge',PHASE.map((n,i)=>[i,n]),'startAge');segUI('reveal',[[0,'Unexplored (black)'],[1,'Explored']],'reveal');segUI('nofog',[[0,'On'],[1,'Off: see everything']],'nofog');updSetupInfo();$('#contBtn').hidden=!hasSave()}
function showTitle(){running=false;paused=false;$('#hud').hidden=true;$('#setupScr').hidden=true;$('#pause').hidden=true;$('#end').hidden=true;$('#title').hidden=false;
 newGame({civ:CKEYS[Math.floor(Math.random()*CKEYS.length)],map:['mainland','lakes','coast'][Math.floor(Math.random()*3)],size:'s',rivals:1,diff:1,peace:0,wonder:0,res:'high',pop:200},true);
 for(const tc of blds.filter(b=>b.type==='tc')){for(const [t,dx,dy] of [['house',-3,0],['house',5,1],['barracks',0,6],['farmstead',6,-3],['sentry',-2,-2],['house',-3,3],['field',5,5],['storehouse',-5,-4]]){if(canPlace(t,tc.x+dx,tc.y+dy,tc.o,false))mkBld(t,tc.o,tc.x+dx,tc.y+dy,true)}}
 computeTerritory();explored.fill(1);buildTitle();cam.z=VW<700?.7:.9;const t0=blds[0];centerOn(t0.x+2,t0.y+2)}
function startGame(){$('#title').hidden=true;$('#end').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(Object.assign({},SETUP),false);$('#loading').hidden=true;beginPlay();
 toast('Tap a villager, then tap a tree, bush or animal to start gathering.','good')},30)}
function beginPlay(){running=true;paused=false;lastAtk=null;pierPurge();$('#chatBtn').hidden=!!S.spectate||!chatLeaders().length;chatLog={};if(S&&S.t<1&&!S.hot)hotSetup();$('#hotClock').hidden=!(S&&S.hot);$('#allyBtn').hidden=!(S.allies>0||P.length>1);$('#hud').hidden=false;lastSig='';panelDirty=true;{const hc=$('#hudArms');if(hc){hc.style.display='';const g=hc.getContext('2d');g.clearRect(0,0,hc.width,hc.height);paintArms(g,hc.width,hc.height,PROF)}}updTop();drawMini();setSpeedUI();setSpeedLbl();updGroups()}
function setSpeedUI(){$('#speed').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.s===S.speed))}
$('#newBtn').onclick=startGame;
$('#contBtn').onclick=()=>{$('#loading').hidden=false;setTimeout(()=>{const ok=load();$('#loading').hidden=true;if(ok){$('#title').hidden=true;beginPlay();toast('Welcome back.','good')}else{toast('That save could not be loaded','bad');$('#contBtn').hidden=true}},30)};
$('#againBtn').onclick=startGame;$('#endTitleBtn').onclick=showTitle;
$('#menuBtn').onclick=()=>{paused=true;save();setSpeedUI();{const e=$('#perfLine');if(e)e.textContent=perfText()}$('#pause').hidden=false};
$('#resumeBtn').onclick=()=>{paused=false;$('#pause').hidden=true;setSpeedLbl()};
$('#quitBtn').onclick=()=>{save();showTitle()};
$('#speed').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;S.speed=+b.dataset.s;setSpeedUI()};
const helpFilter=()=>{const f=$('#helpFind');if(!f)return;const q=f.value.trim().toLowerCase();for(const dt of document.querySelectorAll('#helpScr dl.help dt')){const dd=dt.nextElementSibling,ok=!q||dt.textContent.toLowerCase().includes(q)||(dd&&dd.textContent.toLowerCase().includes(q));dt.style.display=ok?'':'none';if(dd&&dd.tagName==='DD')dd.style.display=ok?'':'none'}};{const f=$('#helpFind');if(f)f.oninput=helpFilter}
const helpOpen=()=>{const f=$('#helpFind');if(f){f.value='';helpFilter()}$('#helpScr').hidden=false};$('#helpBtn').onclick=helpOpen;$('#help2Btn').onclick=helpOpen;$('#helpClose').onclick=()=>{$('#helpScr').hidden=true};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running){save();if(!paused){paused=true;$('#pause').hidden=false;setSpeedUI()}}});
addEventListener('pagehide',save);addEventListener('resize',resize);

resize();makeResSprites();makeResSprites2();makeSway();showTitle();requestAnimationFrame(frame);
window.__boc={tourn:g=>{showTourn();if(g)tournStart(g)},cov:()=>{const civs=Object.keys(CIVS);const miss={u:{},b:{}};for(const c of civs){const reg=PEOPLE[c]||"west",fb=REGFB[reg],sty=CIVS[c].style;for(const t of Object.keys(U)){const L=["u_"+t+"_"+c,"u_"+t+"_"+reg,fb?"u_"+t+"_"+fb:null,"u_"+t].filter(Boolean);if(!L.some(n=>ARTS.has(n)))(miss.u[t]=miss.u[t]||[]).push(c);else if(!L.some(n=>ARTS.has(n+"_b"))&&!["shp","sie","ani"].includes(U[t].tag))(miss.u[t+"(back)"]=miss.u[t+"(back)"]||[]).push(c)}for(const t of Object.keys(B)){const d=B[t];if(!d.w||d.wall||d.flat||d.road)continue;const L=["b_"+t+"_"+c,"b_"+t+"_"+sty,t==="dock"?"e_dock":"b_"+t];if(!L.some(n=>ARTS.has(n)))(miss.b[t]=miss.b[t]||[]).push(c)}}for(const k in miss.u)if(miss.u[k].length===civs.length)miss.u[k]="ALL";for(const k in miss.b)if(miss.b[k].length===civs.length)miss.b[k]="ALL";return miss},showInside:b=>showInside(b),setTruce:(...a)=>setTruce(...a),checkEnd:()=>checkEnd(),get running(){return running},artSprite:(...a)=>artSprite(...a),walkDraw:(...a)=>walkDraw(...a),actDraw:(...a)=>actDraw(...a),get S(){return S},get P(){return P},get units(){return units},get blds(){return blds},get animals(){return animals},tick,newGame,setRun:v=>{running=v},cam,centerOn,mkUnit,mkBld,canPlace,drawUnit,
 fast(n){for(let i=0;i<n;i++){tick();if(!running)break}},mkUnit,render,AU,SFX,musTick,bSprite,CIVS,moveTo:(us,x,y)=>{moveGroup(us,{x,y});for(let i=0;i<0;i++);},save,load,act,tap,confirmPlace,endGame,groupTask,get placing(){return placing},sel:()=>sel,setSel:a=>{sel=a;panelDirty=true},get W(){return W},ter:()=>ter,terr:()=>terr,explored:()=>explored,resT:()=>resT,get pathBudget(){return pathBudget},X:s=>eval(s)};
})();
