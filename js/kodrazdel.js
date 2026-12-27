// -----------------------------------------------------------------------------
var
  kodRazdel =
  {
    1:   // Главная
    {
      path: '',
      name: '{main_main}',
      mapName: '{main_main_map}',
      cont:
      {
        path: '',
        nav : 'mainNavigationFull',
        cont: 'mainContent'
      },
      childs:
      {
        01:
        {
          path: 'map',
          nav : 'mapNav',
          cnav: 'mapNav',
          name: '{portal_map}',
          cont: 'mapContent',
          deep: 1
        },
        02:
        {
          path: 'link',
          nav : 'linkNav',
          cnav: 'linkNav',
          name: '{links}',
          cont: 'linkContent',
          deep: 1
        },
        03:
        {
          path: 'help',
          nav : 'helpNav',
          cnav: 'helpNavClosed',
          name: '{help}',
          mapName: '{help_map}',
          anchorName: '{help_map}',
          cont: 'helpContent',
          deep: 1,
          childs:
          {
            01: {href: 'helpMain'      , name: '{mainaspect}'},
            02: {href: 'helpNavigation', name: '{navigation}'},
            03: {href: 'helpFunction'  , name: '{funcmenu}'  },
            04: {href: 'helpPaths'     , name: '{partitions}'},
            05: {href: 'helpMusic'     , name: '{helpmusic}' }
          }
        },
        04:
        {
          path: 'about',
          nav : 'aboutNav',
          cnav: 'aboutNav',
          name: '{portal_info}',
          cont: 'aboutContent',
          deep: 1
        }
      }
    },
    2:      // Основная серия
    {
      path: 'base',
      name: '{main_game}',
      mapName: '{main_game_map}',
      cont:
      {
        path: '',
        nav : 'baseNavigationFull',
        cont: 'baseContent'
      },
      childs:
      {
        01:  // Silent Hill
        {
          path: 'sh',
          nav : 'shNav',
          cnav: 'shNavClosed',
          name: '{sh}',
          shortName: '{sh1_short}',
          cont: 'shContent',
          size: 'middlenav',
          childs:
          {
            01:
            {
              href: 'shInfo',
              name: '{info}',
              links:
              [                   
                '301', '401', '5010202', '5010302', '5010408',
                '50203', '50206', '50210', '50213', '50303',
                '50803', '50902', '50903', '5110103',
                '60101', '6030524', '6030534', '6030535', '6030536', '6030537',
                '6030601', '6030704', '6030902', '60601', '6070101', '60806'
              ]
            },
            02:
            {
              href: 'shAbout',
              name: '{about}',                    
              links: ['2011601', '20118', '5010202', '5010409']
            },
            03:
            {
              href: 'shPlot',
              name: '{plot}',
              links:
              [
                '20110', '2011406', '2011602', '20503',
                '5010202', '5010302', '5010410', '50803',
                '6030420', '6030434', '6030524', '6030602', '6030603', '6030604',
                '6030605', '6030606', '6030607', '6030608'
              ]
            },
            04:
            {
              href: 'shVersion',
              name: '{version}',
              separ: '{guide}',
              links: ['2011701', '20119', '30102', '50602', '6010123']
            },
            05:
            {
              href: 'shPerson',
              name: '{person}',
              links:   
              [ 
               '2011404', '20305', '20505', '30103', '30104', '5010201', '5010202',
               '5010206', '5010301', '5010302', '5010305', '5010406', '5010407',
               '5010411', '5010435', '5010438', '5010442', '50206', '50213',
               '6010122', '6030420', '6030434', '6030601', '6030634', '6030635',
               '6070101'
              ]
            },
            06:
            {
              href: 'shHarmGen',
              name: '{monster}',
              links:
              [
                '5010202', '5010302', '5010412', '5010447', '5010454', '50210',
                '50303', '50903', '6010121', '6030319', '6030320', '6030701', 
                '6030704'
              ]
            },
            07:
            {
              href: 'shWeapon',
              name: '{weapon}',
              links:
              [
                '20108', '20110', '2011301',
                '5010451', '50902', '50903', '6030326'
              ]
            },
            08:
            {
              href: 'shItem',
              name: '{item}',
              links:
              [                                      
                '20107', '20110', '2011301', '5010437', '5010446', '5010451',
                '50902', '50903', '6030463', '6030464', '6030477'
              ]
            },
            09: {href: 'shMemo', name: '{memo}', links: ['20110', '30103']},
            10:
            {
              href: 'shPassage',
              path: 'shPassage',
              name: '{passage}',
              legend : 238,
              childs:
              {
                01:
                {
                  href: 'shPassageMain',
                  name: '{intro}',
                  links:
                  [
                   '20106', '20107', '20108', '20109', '20111', '20112', '20113', '2011406',
                   '2011602', '2011703', '50902', '50903', '60101', '6060127'
                  ]
                },
                02:
                {
                  href: 'shPassageDream',
                  name: '{sh1psg01}',
                  links: ['6010104', '6030603', '6030604']
                },
                03:
                {
                  href: 'shPassage5To2',
                  name: '{sh1psg02}',
                  links: [
                   '2011301', '6010105', '6010106',
                   '6030534', '6030605', '6030705', '6030706'
                  ]
                },
                04:
                {
                  href: 'shPassageSchool',
                  name: '{sh1psg03}',
                  links: ['2011102', '6010107', '6030707', '6030708']
                },
                05:
                {
                  href: 'shPassageAlterSchool',
                  name: '{sh1psg04}',
                  links: ['2011103', '6010108', '6010109', '6030712', '6030714']
                },
                06:
                {
                  href: 'shPassageBalkan',
                  name: '{sh1psg05}',
                  links: ['2011301', '6010110', '6010111', '6030463', '6030606']
                },
                07:
                {
                  href: 'shPassageCenter',
                  name: '{sh1psg06}',
                  links: ['6010112', '6030535', '6030710']
                },
                08:
                {
                  href: 'shPassageHospital',
                  name: '{sh1psg07}',
                  links: ['6010113', '6030608', '6030464']
                },
                09:
                {
                  href: 'shPassageAlterHospital',
                  name: '{sh1psg08}',
                  links:
                  [
                   '2011104', '6010114',
                   '6030602', '6030606', '6030607', '6030709', '6030713'
                  ]
                },
                10:
                {
                  href: 'shPassageAntique',
                  name: '{sh1psg09}',
                  links:
                  [
                   '6010112', '6010115', '6030314', '6030315', '6030316',
                   '6030445', '6030535', '6030605', '6030607'
                  ]
                },
                11:
                {
                  href: 'shPassageAlterCenter',
                  name: '{sh1psg10}',
                  links:['6010112', '6030535', '6030607', '6030715']
                },
                12:
                {
                  href: 'shPassageSewer',
                  name: '{sh1psg11}',
                  links: ['6010116', '6030711']
                },
                13:
                {
                  href: 'shPassageResort',
                  name: '{sh1psg12}',
                  links:
                  [
                   '2011105', '2011106',
                   '6010117', '6010118', '6030445', '6030464', '6030536',
                   '6030602', '6030605', '6030606', '6030608', '6030611'
                  ]
                },
                14:
                {
                  href: 'shPassagePark',
                  name: '{sh1psg13}',
                  links:
                  [
                    '6010119', '6030463', '6030464', '6030537',
                    '6030602', '6030605', '6030606', '6030716'
                  ]
                },
                15:
                {
                  href: 'shPassageNowhere',
                  name: '{sh1psg14}',
                  separ: ' ',
                  links:
                  [
                    '2011107', '2011108', '2011109', '20112', '5010413', '5010435', '5010454',
                    '6010120', '6030463', '6030464', '6030411', '6030420', '6030434',
                    '6030602', '6030605', '6030606', '6030607', '6030608',
                    '6030717', '6030718', '6030719'
                  ]
                },
                16:
                {
                  href: 'shPassageFast',
                  name: '{sh1psgfast}',
                  links: ['20111', '2011301', '2011302']
                }
              }
            },
            11:
            {
              href: 'shRiddle',
              path: 'shRiddle',
              name: '{riddle}',
              childs:
              {
                01: {href: 'shRiddleMain'   , name: '{table}'      , links: ['20110']  , separ: ' '},
                02: {href: 'shRiddlePiano'  , name: '{piano}'      , links: ['2011004']            },
                03: {href: 'shRiddleVentel' , name: '{ventel}'     , links: ['2011005']            },
                04: {href: 'shRiddleDesc'   , name: '{descs}'      , links: ['2011009']            },
                05: {href: 'shRiddleRound'  , name: '{kodround}'   , links: ['2011013']            },
                06: {href: 'shRiddleDoor'   , name: '{doorwithkod}', links: ['2011013']            },
                07: {href: 'shRiddleZodiak' , name: '{zodiak}'     , links: ['2011015']            },
                08: {href: 'shRiddlePicture', name: '{pictures}'   , links: ['2011015']            },
                09: {href: 'shRiddleDead'   , name: '{deadlist}'   , links: ['2011015']            }
              }
            },
            12:
            {
              href: 'shEnding',
              name: '{ending}',
              links:
              [                  
                '2011003', '2011005', '2011011', '2011013', '2011014', '2011015', '2011602',
                '30104', '5010202', '5010413', '6010120', '6030464', '6030477',
                '6030525', '6030635', '6030717', '6030718'
              ]
            },
            13:
            {
              href: 'shSecret',
              path: 'shSecret',
              name: '{secret}',
              separ: '{media}',
              childs:
              {
                01:
                {
                  href: 'shSecretItem',
                  name: '{weapon_item}',
                  links:    
                  [
                    '20107', '20108', '2011003', '2011006', '20112', '2011302',
                    '5010206', '5010305', '5010451', '5010455', '50902', '50903',
                    '6010102', '6010106', '6010110', '6030477'
                  ]
                },
                02:
                {
                  href: 'shSecretMax',
                  name: '{maximum}',
                  links:
                  [
                    '2011016', '20112', '2011301', '50902', '50903'
                  ]
                }
              }
            },
            14:
            {
              href: 'shGallery',
              path: 'shGallery',
              name: '{gallery}',
              gallery: true,
              links:
                [                
                  '30104', '30105', '50202', '50203', '50206', '50210', '50213',
                  '50303', '50803', '5110103', '6070101'
                ],
              childs:
              {
                00: {href: ''                      , name: ''        , separ: '{conceptart}'},
                01: {href: 'shGalleryPoster'       , name: '{poster}'                       },
                02: {href: 'shGalleryCollag'       , name: '{collag}'                       },
                03: {href: 'shGalleryDraw'         , name: '{drawing}'                      },
		04: {href: 'shGalleryPerson'       , name: '{person}'                       },
		05: {href: 'shGalleryMonster'      , name: '{monster}', separ: '{gameart}'  },
                06: {href: 'shGalleryPassageScreen', name: '{passagescreen}'                },
                07: {href: 'shGalleryLocation'     , name: '{location}'                     },
                08: {href: 'shGalleryBugs'         , name: '{bugs}'                         },
                09: {href: 'shGalleryDemo'         , name: '{demoversion}'                  },
                10: {href: 'shGalleryCamera'       , name: '{camerahack}'                   },
                11: {href: 'shGalleryHidden'       , name: '{hiddenart}' , separ: '{other}' },
                12: {href: 'shGalleryFirstComics'  , name: '{firstcomics}'                  },
                13: {href: 'shGalleryIcon'         , name: '{icon}'                         },
                14: {href: 'shGalleryAvatar'       , name: '{avatar}'                       },
                15: {href: 'shGalleryHumor'        , name: '{humor}'                        },
                16: {href: 'shGalleryTextures'     , name: '{textures}'  , files: true      }
              }
            },
            15:
            {
              href: 'shAudio',
              path: 'shAudio',
              name: '{audio}',
              audio: true,
              links: ['30106', '50203', '50603', '60806'],
              childs:
              {
                01: {href: 'shAudioOst'  , name: '{ost}'                      },
                02: {href: 'shAudioCst'  , name: '{cst}'                      },
                03: {href: 'shAudioNever', name: '{never}'                    },
                04: {href: 'shAudioText' , name: '{texts}'                    },
                05: {href: 'shAudioNotes', name: '{audionotes}', gallery: true},
                06: {href: 'shAudioMidi' , name: '{midi}'                     },
                07: {href: 'shAudioGame' , name: '{gameaudio}'                }
              }
            },
            16:
            {
              href: 'shVideo',
              path: 'shVideo',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'shVideoGeneral'  , name: '{generalvideo}'                                        },
                02: {href: 'shVideoCutscenes', name: '{cutscenes}'   , links: ['20110', '2011406', '2011507']}
              }
            },
            17:
            {
              href: 'shFiles',
              path: 'shFiles',
              name: '{files}',
              files: true,
              childs:
              {
                01:
                {
                  href: 'shFilesGame',
                  name: '{game}',
                  links: ['2011702', '2011703', '20119', '30108'] 
                },
                02: {href: 'shFilesPatch', name: '{patch}' , links: ['2011701']},
                03: {href: 'shFilesSave' , name: '{saving}', links: ['2011701']},
                04: {href: 'shFilesOther', name: '{other}' , links: ['20119']  }
              }
            },
            18: {href: 'shArticle', name: '{article}', separ: '{faq}', article: true, links: ['20102']},
            19:
            {
              href: 'shAndroid',
              name: '{shandroid}',
              links: ['2011701', '2011703']
            }
          }
        },
        02:  // Silent Hill 2
        {
          path: 'sh2',
          nav : 'sh2Nav',
          cnav: 'sh2NavClosed',
          name: '{sh2}',
          shortName: '{sh2_short}',
          cont: 'sh2Content',
          size: 'middlenav',
          childs:
          {
            01:
            {
              href: 'sh2Info',
              name: '{info}',
              links:
              [
                '5010203', '5010303', '5010415', '5010433', '5010440', '5010443',
                '5010445', '5010446', '5010452', '5010453', '5010455', '50204',
                '50207', '50208', '50211', '50214', '503', '505',
                '50601', '50602', '50603', '50804', '50905',
                '5110104', '5110201', '5110202', '5110203', '5110204', '5110207',
                '5110208', '5110209', '5110210', '5110214', '5110215',
                '60102', '602',
                '6030312', '6030319', '6030320', '6030323', '6030324', '6030326',
                '6030422', '6030453', '6030465', '6030466', '6030467', '6030529',
                '6030532', '6030538', '6030539', '6030613', '6030647',
                '6030648', '6030653', '6030675', '6030720', '6030903',
                '60402', '60603', '60604', '60702', '60806', '60901'
              ],
            },
            02:
            {
              href: 'sh2About',
              name: '{about}',
              links:
              [         
                '20214', '20210', '2021506', '2021701', '2021405', '20219',
                '5010203', '5010416'
              ]
            },
            03:
            {
              href: 'sh2Plot',
              path: 'sh2Plot',
              name: '{plot}',
              childs:
              {
                01:
                {
                  href: 'sh2PlotMain',
                  name: '{memoscenario}',
                  links:
                  [
                    '20205', '20210', '2021506', '2021702', '5010203', '5010303',
                    '5010417', '5010418', '50204', '50207', '50804', '6030529',
                    '6030614', '6030615', '6030616', '6030617', '6030618',
                    '6030620', '60603', '60604'
                  ]
                },
                02:
                {
                  href: 'sh2PlotBW',
                  name: '{bwscenario}',
                  links:
                  [ 
                    '20205', '2021014', '2021702', '5010203', '5010303', '5010417',
                    '5010418', '50208', '6030614', '6030619', '6030620', '6030621',
                    '6030622'
                  ]
                }
              }
            },
            04:
            {
              href: 'sh2Version',
              name: '{version}',
              links: ['50502', '50601', '50602', '602'],
              separ: '{guide}'
            },
            05:
            {
              href: 'sh2Person',
              name: '{person}',
              links: [                        
                '2021503', '2021807', '5010201', '5010203', '5010301', '5010303',
                '5010407', '5010418', '5010438', '5010443', '5010453', '50204',
                '50207', '50208', '50305', '50905', '5110207', '6010219', '6010220',
                '6030312', '6030323', '6030613', '6030647', '6030675', '6030903',
                '60604'
              ]
            },
            06:
            {
              href: 'sh2HarmGen',
              name: '{monster}',
              links:
              [ 
                '5010203', '5010303', '5010419', '5010447', '5010452',
                '50211', '50216', '50303', '50307', '50804', '50905',
                '5110201', '5110202', '5110203', '5110204', '5110208',
                '5110209', '5110210', '5110214', '5110215',
                '6010218', '6030319', '6030422', '6030720', '60404'
              ]
            },
            07:
            {
              href: 'sh2Weapon',
              path: 'sh2Weapon',
              name: '{weapon}',
              childs:
              {
                01:
                {
                  href: 'sh2WeaponMain',
                  name: '{memoscenario}',
                  links:
                  [
                    '2020801', '2021001', '2021301',
                    '50905', '6010204', '6030326', '6040202'
                  ]
                },
                02:
                {
                  href: 'sh2WeaponBW',
                  name: '{bwscenario}',
                  links: ['2020802', '2021014', '2021807', '6030326', '6040202']
                }
              }
            },
            08:
            {
              href: 'sh2Item',
              path: 'sh2Item',
              name: '{item}',
              childs:
              {
                01:
                {
                  href: 'sh2ItemMain',
                  name: '{memoscenario}',
                  links:
                  [         
                    '2020701', '2020901', '2021001', '2021301',
                    '5010437', '5010446', '50905', '6010204',
                    '6030465', '6030466', '6030467', '6030477'
                  ]
                },
                02:
                {
                  href: 'sh2ItemBW',
                  name: '{bwscenario}',
                  links:
                  [
                    '2020702', '2020902', '2021014', '5010437',
                    '5010446', '6010204', '6030465', '6030466'
                  ]
                }
              }
            },
            09:
            {
              href: 'sh2Memo',
              path: 'sh2Memo',
              name: '{memo}',
              childs:
              {
                01:
                {
                  href: 'sh2MemoMain',
                  name: '{memoscenario}',
                  links: ['2020801', '2021001', '6030465', '6030467']
                },
                02:
                {
                  href: 'sh2MemoBW',
                  name: '{bwscenario}',
                  links: ['2020802', '2021014', '6030465']
                }
              }
            },
            10:
            {
              href: 'sh2Passage',
              path: 'sh2Passage',
              name: '{passage}',
              legend : 238,
              tree: true,
              childs:
              {
                01:
                {
                  href: 'sh2PassageMain',
                  name: '{memoscenario}',
                  header: true,
                  links:
                  [
                   '20206', '2020701', '2020801', '2020901', '20211', '20212',
                   '20213', '2021506', '2021702', '2021805', '50905', '6010203',
                   '6030537', '6030538', '6030613', '6030720', '60603', '60604'
                  ]
                },
                02:
                {
                  href: 'sh2PassageTown',
                  name: '{sh2psg01}',
                  links:
                  [
                    '2021301', '6010206',
                    '6030538', '6030614', '6030615', '6030721', '6030725'
                  ]
                },
                03:
                {
                  href: 'sh2PassageWoodSide',
                  name: '{sh2psg02}',
                  links:
                  [
                    '2021102', '5010452', '6010207', '6030422', '6030616',
                    '6030617', '6030722', '6030723',
                  ]
                },
                04:
                {
                  href: 'sh2PassageBlueCreek',
                  name: '{sh2psg03}',
                  links:
                  [
                    '2021103', '2021104', '2021301', '5010452', '6010207',
                    '6030422', '6030615', '6030723'
                  ]
                },
                05:
                {
                  href: 'sh2PassageMaria',
                  name: '{sh2psg04}',
                  links:
                  [
                    '2021301', '6010206', '6010208', '6030538', '6030616',
                    '6030617', '6030619', '6030620'
                  ]
                },
                06:
                {
                  href: 'sh2PassageHospital',
                  name: '{sh2psg05}',
                  links:
                  [
                    '2021105', '5010452', '6010209', '6030422', '6030617',
                    '6030619', '6030620', '6030624', '6030723'
                  ]
                },
                07:
                {
                  href: 'sh2PassageAlterHospital',
                  name: '{sh2psg06}',
                  anchorName: '{sh2psg06_anch}',
                  links:
                  [
                    '2021106', '5010452', '6010210', '6030422', '6030617',
                    '6030619', '6030620', '6030627', '6030723', '6030728'
                  ]
                },
                08:
                {
                  href: 'sh2PassageAlterTown',
                  name: '{sh2psg07}',
                  links: ['6010211', '6030538', '6030726']
                },
                09:
                {
                  href: 'sh2PassageHistorical',
                  name: '{sh2psg08}',
                  links: ['2021301', '6010212']
                },
                10:
                {
                  href: 'sh2PassagePrison',
                  name: '{sh2psg09}',
                  links: ['6010213', '6030616', '6030730']
                },
                11:
                {
                  href: 'sh2PassageLabirinth',
                  name: '{sh2psg10}',
                  links:
                  [
                    '2021107', '2021108', '5010452', '6010214', '6030422',
                    '6030537', '6030615', '6030616', '6030619', '6030620',
                    '6030629', '6030723', '6030726', '6030727'
                  ]
                },
                12:
                {
                  href: 'sh2PassageHotel',
                  name: '{sh2psg11}',
                  anchorName: '{sh2psg11_anch}',
                  links:
                  [
                    '2021109', '6010215', '6030617', '6030618', '6030727'
                  ]
                },
                13:
                {
                  href: 'sh2PassageAlterHotel',
                  name: '{sh2psg12}',
                  links:
                  [
                    '2021301', '20212', '5010452', '6010216', '6010217',
                    '6030422', '6030615', '6030618', '6030619', '6030620',
                    '6030723', '6030729'
                  ]
                },
                14:
                {
                  href: 'sh2PassageBW',
                  name: '{bwscenario}',
                  header: true,
                  links:
                  [
                    '20206', '2020702', '2020802', '2020902', '2021110',
                    '2021702', '6010221', '6030538', '6030614', '6030619',
                    '6030621', '6030622', '6030721', '6030722'
                  ]
                }
              }
            },
            11:
            {
              href: 'sh2Riddle',
              path: 'sh2Riddle',
              name: '{riddle}',
              childs:
              {
                01: {href: 'sh2RiddleMain'      , name: '{table}'      , links: ['20210']  , separ: '{memoscenario}'},
                02: {href: 'sh2RiddleClock'     , name: '{clockriddle}', links: ['2021003']                         },
                03: {href: 'sh2RiddleSeif'      , name: '{seif}'       , links: ['2021004']                         },
                04: {href: 'sh2RiddleCoins'     , name: '{monets}'     , links: ['2021004']                         },
                05: {href: 'sh2RiddleHospital'  , name: '{3fhospital}' , links: ['2021006']                         },
                06: {href: 'sh2RiddleTrick'     , name: '{trick}'      , links: ['2021007']                         },
                07: {href: 'sh2RiddleCub'       , name: '{cubroom}'    , links: ['2021011']                         },
                08: {href: 'sh2RiddleHang'      , name: '{hangup}'     , links: ['2021011']                         },
                09: {href: 'sh2RiddleMusicBox'  , name: '{musicbox}'   , links: ['2021012'], separ: '{bwscenario}'  },
                10: {href: 'sh2RiddleGreenHouse', name: '{greenhouse}' , links: ['2021014']                         }
              }
            },
            12:
            {
              href: 'sh2Ending',
              name: '{ending}',
              links:                                     
              [
                '2021002', '2021004', '2021005', '2021009', '2021013', '2021014',
                '2021301', '5010203', '5010420', '5010437', '6010217', '6030465',
                '6030466', '6030467', '6030614', '6030630', '6030631', '6030675',
                '6030903'
              ]
            },
            13:
            {
              href: 'sh2Secret',
              path: 'sh2Secret',
              name: '{secret}',
              separ: '{makegame}',
              childs:
              {
                01:
                {
                  href: 'sh2SecretItem',
                  name: '{weapon_item}',
                  links:
                  [
                    '20207', '20208', '2021002', '2021004', '2021005',
                    '2021013', '2021014', '20212', '2021302', '5010437', '50905',
                    '6010204', '6010217', '6010221', '6030465', '6030466',
                    '6030467', '6030477', '6030630', '6030631'
                  ]
                },
                02:
                {
                  href: 'sh2SecretMax',
                  name: '{maximum}',
                  links: ['20212', '2021301', '50905', '6010204']
                }
              }
            },
            14:
            {
              href: 'sh2MO',
              path: 'sh2MO',
              name: '{makegame}',
              links: ['20202', '2021701', '51005', '51006', '51007'],
              separ: '{media}',
              childs:
              {
                01: {href: 'sh2MOAbout'  , name: '{info}'                                    },
                02: {href: 'sh2MOBio'    , name: '{bios}'                                    },
                03: {href: 'sh2MOMenu'   , name: '{menu}'   , gallery: true                  },
                04: {href: 'sh2MOGallery', name: '{gallery}', gallery: true, separ: '{media}'},
                05: {href: 'sh2MOVideo'  , name: '{video}'  , video: true                    },
              }
            },
            15:
            {
              href: 'sh2Gallery',
              path: 'sh2Gallery',
              name: '{gallery}',
              gallery: true,
              links:
              [
                '2021403', '2021404', '2021806', '50202', '50204', '50207',
                '50208', '50211', '50214', '50302', '50303', '50304', '50305',
                '50503', '50505', '50804', '5110104',
                '5110201', '5110202', '5110203', '5110204', '5110207',
                '5110208', '5110209', '5110210', '5110214', '5110215',
                '60203'
              ],
              childs:
              {
                00: {href: ''                       , name: ''               , separ: '{conceptart}'},
                01: {href: 'sh2GalleryCollag'       , name: '{collag}'                              },
                02: {href: 'sh2GalleryLogo'         , name: '{logotip}'                             },
                03: {href: 'sh2GalleryPerson'       , name: '{person}'                              },
                04: {href: 'sh2GalleryMonster'      , name: '{monster}'                             },
                05: {href: 'sh2GalleryDraw'         , name: '{drawing}'      , separ: '{gameart}'   },
                06: {href: 'sh2GalleryPassageScreen', name: '{passagescreen}'                       },
                07: {href: 'sh2GalleryLocation'     , name: '{location}'                            },
                08: {href: 'sh2GalleryCamera'       , name: '{camerahack}'                          },
                09: {href: 'sh2GalleryHidden'       , name: '{hiddenart}'    , separ: '{manuals}'   },
                10: {href: 'sh2GalleryManual'       , name: '{dcmanual}'     , separ: '{other}'     },
                11: {href: 'sh2GalleryIcon'         , name: '{icon}'                                },
                12: {href: 'sh2GalleryAvatar'       , name: '{avatar}'                              },
                13: {href: 'sh2GalleryAnimation'    , name: '{animation}'                           },
                14: {href: 'sh2GalleryHumor'        , name: '{humor}'                               },
                15: {href: 'sh2GalleryTextures'     , name: '{textures}'     , files: true          }
              }
            },
            16:
            {
              href: 'sh2Audio',
              path: 'sh2Audio',
              name: '{audio}',
              audio: true,
              links: ['50204', '50603', '60806'],
              childs:
              {
                01: {href: 'sh2AudioOst'  , name: '{ost}'                      },
                02: {href: 'sh2AudioCst'  , name: '{cst}'                      },
                03: {href: 'sh2AudioNever', name: '{never}'                    },
                04: {href: 'sh2AudioText' , name: '{texts}'                    },
                05: {href: 'sh2AudioNotes', name: '{audionotes}', gallery: true},
                06: {href: 'sh2AudioMidi' , name: '{midi}'                     },
                07: {href: 'sh2AudioGame' , name: '{gameaudio}'                }
              }
            },
            17:
            {
              href: 'sh2Video',
              path: 'sh2Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'sh2VideoGeneral'  , name: '{generalvideo}', links: ['2021405']         },
                02: {href: 'sh2VideoCutscenes', name: '{cutscenes}'   , links: ['20210', '2021506']}
              }
            },
            18:
            {
              href: 'sh2Files',
              path: 'sh2Files',
              name: '{files}',
              files: true,
              childs:
              {
                01: {href: 'sh2FilesLang'   , name: '{translation}', links: ['20220']  },
                02: {href: 'sh2FilesPatch'  , name: '{patch}'      , links: ['20220']  },
                03: {href: 'sh2FilesNocd'   , name: '{nocd}'       , links: ['2021802']},
                04: {href: 'sh2FilesTrainer', name: '{trainer}'    , links: ['60402']  },
                05: {href: 'sh2FilesSave'   , name: '{saving}'     , links: ['2021802']},
                06: {href: 'sh2FilesScreen' , name: '{screensaver}', links: ['20215']  },
                07: {href: 'sh2FilesModding', name: '{modding}'    , links: ['2021802']}
              }
            },
            19:
            {
              href: 'sh2Article',
              name: '{article}',
              separ: '{faq}',
              article: true,
              links: ['5100702', '5100704', '5100712', '5100713']
            },
            20:
            {
              href: 'sh2Problem',
              name: '{techproblem}',
              links: ['2021801', '2021802', '2021803']
            }
          }
        },
        03:  // Silent Hill 3
        {
          path: 'sh3',
          nav : 'sh3Nav',
          cnav: 'sh3NavClosed',
          name: '{sh3}',
          cont: 'sh3Content',
          size: 'middlenav',
          childs:
          {
            01:
            {
              href: 'sh3Info',
              name: '{info}',
              links:                                     
              [                            
                '201', '205', '301', '402',
                '5010201', '5010204', '5010205', '5010206', '5010207',
                '5010301', '5010303', '5010304', '5010407', '5010422', '5010430',
                '50205', '50209', '50212', '50215', '50218', '505',
                '50601', '50602', '50603', '50805', '509', '5110105', '5110206',
                '5110211', '5110212', '5110213', '5110216', '5110217', '51103',
                '60103', '6030401', '6030411', '6030413', '6030417', '6030423',
                '6030433', '6030435', '6030461', '6030464', '6030469', '6030470',
                '6030476', '6030479', '6030525', '6030528', '6030532', '6030537',
                '6030538', '6030539', '6030602', '6030603', '6030604', '6030633',
                '6030701', '6030731', '6030904', '60403', '60601', '60602',
                '6070102', '6070107', '60702', '60806', '60902', '60903'
              ],
            },
            02: 
            {
              href: 'sh3About', 
              name: '{about}', 
              links:  
              [
                '20310', '2031601', '2031603', '20318', 
                '5010204', '5010304', '5010423'
              ]
            },
            03: 
            {           
              href: 'sh3Plot', 
              name: '{plot}',
              links: 
              [
                '20103', '20310', '2031406', '2031602', '20503', 
                '5010204', '5010304', '5010424'
              ]
            },
            04: 
            {
              href: 'sh3Version', 
              name: '{version}', 
              separ: '{guide}',
              links: ['50502', '50601', '50602']
            },
            05:         
            {
              href: 'sh3Person', 
              name: '{person}',
              links:                          
              [                                    
                '20105', '2031403', '20505', '30103', '30104', 
                '5010204', '5010304', '5010406', '5010411', '5010425', '5010432',
                '5010434', '5010435', '5010438', '5010439', '5010442', '5010444',
                '5010449', '5010450', '50215', '5110211', '5110212', '6010317', 
                '6010318', '6030420', '6030433', '6030435', '6030633', '6030602', 
                '6030603', '6040304', '60602', '6070102'
              ]
            },
            06: 
            {
              href: 'sh3HarmGen', 
              name: '{monster}',
              links: 
              [
                '20310', '2031302', '2031404', 
                '5010204', '5010304', '5010426', '5010433', '5010447', '5010454',
                '50212', '5110206', '5110213', '5110216', '5110217',
                '6030319', '6030320', '6030411', '6030701', '6030731', '60404'
              ]
            },
            07: 
            {
              href: 'sh3Weapon', 
              name: '{weapon}', 
              links: ['20308', '2030902', '20310', '2031301', '6010303', '6030326', '6040305']
            },
            08: 
            {
              href: 'sh3Item', 
              name: '{item}',
              links: 
              [
                '20307', '2030902', '20310', '2031301', 
                '6010303', '6010319', '6030326', '6040305', '6030464', '6030469',
                '6030470', '6030476'
              ]
            },
            09:
            {
              href: 'sh3Memo',
              path: 'sh3Memo',
              name: '{memo}',
              links: ['20308', '20310', '20311', '6030469', '6030476'],
              childs:
              {
                01: {href: 'sh3MemoMain' , name: '{notebook}' },
                02: {href: 'sh3MemoItem' , name: '{item}'     },
                03: {href: 'sh3MemoOther', name: '{othermemo}'}
              }
            },
            10:
            {
              href: 'sh3Passage',
              path: 'sh3Passage',
              name: '{passage}',
              legend : 238,
              childs:
              {
                01: 
                {
                  href: 'sh3PassageMain', 
                  name: '{intro}',
                  links: 
                  [
                    '20305', '20306', '20307', '20308', '20309', '20311', '20312', 
                    '20313', '2031406', '2031506', '2031602', '2031703', 
                    '6010301', '6030633', '6030731', '60601', '60903'
                  ]
                },
                02: 
                {
                  href: 'sh3PassageDream', 
                  name: '{sh3psg01}',
                  links: ['6010304', '6030635', '6030733', '6030734']
                },
                03: 
                {
                  href: 'sh3PassageShoppingCenter',
                  name: '{sh3psg02}',
                  links: 
                  [
                    '2031102', '2031301', '2031302', '6010305', '6030636', 
                    '6030637', '6030735'
                  ]
                },
                04: 
                {
                  href: 'sh3PassageAlterShoppingCenter', 
                  name: '{sh3psg03}',
                  links: ['2031302', '6010306', '6030736', '6030742']
                },
                05: 
                {
                  href: 'sh3PassageMetro', 
                  name: '{sh3psg04}',
                  links: ['6010307', '6030738']
                },
                06: 
                {
                  href: 'sh3PassageSewer', 
                  name: '{sh3psg05}',
                  links: ['2031301', '6010308']
                },
                07: 
                {
                  href: 'sh3PassageHiltop', 
                  name: '{sh3psg06}',
                  links: ['2031301', '6010309', '6030638']
                },
                08: 
                {
                  href: 'sh3PassageAlterHiltop', 
                  name: '{sh3psg07}',
                  links: ['6010310', '6030739']
                },
                09: 
                {
                  href: 'sh3PassageHouse', 
                  name: '{sh3psg08}',
                  links: ['20312', '2031302', '6010311', '6030634', '6030741']
                },
                10: 
                {
                  href: 'sh3PassageHospital', 
                  name: '{sh3psg09}',
                  links: ['2031103', '2031104', '6010312', '6010313', '6030639', '6030640', '6030641', '6030737']
                },
                11: 
                {
                  href: 'sh3PassageAlterHospital', 
                  name: '{sh3psg10}',
                  links: ['2031105', '2031302', '6010314', '6030743']
                },
                12: 
                {
                  href: 'sh3PassagePark', 
                  name: '{sh3psg11}',
                  links: ['2031302', '6010315', '6030744']
                },
                13: 
                {
                  href: 'sh3PassageChurch', 
                  name: '{sh3psg12}',
                  links: ['2031106', '2031302', '6010316', '6030745']
                }
              }
            },
            11:
            {
              href: 'sh3Riddle',
              path: 'sh3Riddle',
              name: '{riddle}',
              childs:
              {
                01: {href: 'sh3RiddleMain'     , name: '{table}'     , links: ['20310'  ], separ: ' '},
                02: {href: 'sh3RiddleShekspier', name: '{shekspier}' , links: ['2031003']            },
                03: {href: 'sh3RiddleDoor'     , name: '{kodeddoor}' , links: ['2031010']            },
                04: {href: 'sh3RiddleCase'     , name: '{kodforcase}', links: ['2031010']            },
                05: {href: 'sh3RiddleCrematory', name: '{crematory}' , links: ['2031011']            },
                06: {href: 'sh3RiddleTaro'     , name: '{tarot}'     , links: ['2031013']            }
              }
            },
            12: 
            {
              href: 'sh3Ending', 
              name: '{ending}', 
              links: ['20310', '5010427', '6010316', '6030646', '6030647']
            },
            13:
            {
              href: 'sh3Secret',
              path: 'sh3Secret',
              name: '{secret}',
              separ: '{media}',
              childs:
              {
                01:                                                                 
                {
                  href: 'sh3SecretWeapon', 
                  name: '{weapon}',
                  links: ['20307', '20308', '2031003', '2031006', '2031007', '20312', '5010451', '6010303', '6010319']
                },
                02: 
                {
                  href: 'sh3SecretPassage', 
                  name: '{rusepassage}',
                  links: ['2031004', '2031009', '2031009', '2031011', '2031012', '2031013']
                },
                03: 
                {
                  href: 'sh3SecretMax', 
                  name: '{maximum}',
                  links: ['20310','2031302']
                }
              }
            },
            14:
            {
              href: 'sh3Gallery',
              path: 'sh3Gallery',
              name: '{gallery}',
              gallery: true,
              links: 
              [
                '40205', '50205', '50209', '50212', '50215', '50505', '50805', 
                '5110105', '5110206', '5110211', '5110212', '5110213', '5110216', 
                '5110217', '51103', '6070102', '60903'
              ],
              childs:
              {
                00: {href: ''                       , name: ''               , separ: '{conceptart}'},
                01: {href: 'sh3GalleryCollag'       , name: '{collag}'                              },
                02: {href: 'sh3GalleryLogo'         , name: '{logotip}'                             },
                03: {href: 'sh3GalleryPerson'       , name: '{person}'                              },
                04: {href: 'sh3GalleryMonster'      , name: '{monster}'                             },
                05: {href: 'sh3GalleryDraw'         , name: '{drawing}'      , separ: '{gameart}'   },
                06: {href: 'sh3GalleryPassageScreen', name: '{passagescreen}'                       },
                07: {href: 'sh3GalleryScreen'       , name: '{screen}'       , separ: '{manuals}'   },
                08: {href: 'sh3GalleryPressKit'     , name: '{presskit}'     , separ: '{other}'     },
                09: {href: 'sh3GalleryIcon'         , name: '{icon}'                                },
                10: {href: 'sh3GalleryAvatar'       , name: '{avatar}'                              },
                11: {href: 'sh3GalleryAnimation'    , name: '{animation}'                           },
                12: {href: 'sh3GalleryHumor'        , name: '{humor}'                               },
                13: {href: 'sh3GalleryTextures'     , name: '{textures}'     , files: true          }
              }
            },
            15:
            {
              href: 'sh3Audio',
              path: 'sh3Audio',
              name: '{audio}',
              audio: true,
              links: ['50205', '50603', '60806'],
              childs:
              {
                01: {href: 'sh3AudioOst'  , name: '{ost}'      },
                02: {href: 'sh3AudioCst'  , name: '{cst}'      },
                03: {href: 'sh3AudioNever', name: '{never}'    },
                04: {href: 'sh3AudioText' , name: '{texts}'    },
                05: {href: 'sh3AudioMidi' , name: '{midi}'     },
                06: {href: 'sh3AudioGame' , name: '{gameaudio}'}
              }
            },
            16:
            {
              href: 'sh3Video',
              path: 'sh3Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: 
                {
                  href: 'sh3VideoGeneral', 
                  name: '{generalvideo}',
                  links: ['50218']
                },
                02: 
                {
                  href: 'sh3VideoCutscenes', 
                  name: '{cutscenes}',
                  links: ['20310', '2031406', '2031506', '60902', '60903'],
                },
                03: 
                {
                  href: 'sh3VideoReviews', 
                  name: '{reviews}',
                  links: ['20302', '20318']
                }
              }
            },
            17:
            {
              href: 'sh3Files',
              path: 'sh3Files',
              name: '{files}',
              files: true,
              childs:
              {
                01: {href: 'sh3FilesLang' , name: '{translation}', links: ['2031702', '2031704']},
                02: {href: 'sh3FilesNoDvd', name: '{nodvd}'      , links: ['2031701', '2031704']},
                03: {href: 'sh3FilesSave' , name: '{saving}'     , links: ['20310']             },
                04: {href: 'sh3FilesOther', name: '{other}'      , links: ['20319']             }
              }
            },
            18: 
            {
              href: 'sh3Article', 
              name: '{article}', 
              article: true, 
              separ: '{faq}',
              links: ['20302', '2031603']
            },
            19: 
            {
              href: 'sh3Problem', 
              name: '{techproblem}',
              links: ['2031704']
            }
          }
        },
        04:  // Silent Hill 4
        {
          path: 'sh4',
          nav : 'sh4Nav',
          cnav: 'sh4NavClosed',
          name: '{sh4}',
          mapName: '{sh4_map}',
          anchorName: '{sh4_anchor}',
          cont: 'sh4Content',
          size: 'middlenav',
          childs:
          {
            01: 
            {
              href: 'sh4Info', 
              name: '{info}',
              links: 
              [
                '50601', '50602', '50603', '5100706', '5110106', '5110218',
                '60303', '6030428', '6030436', '6030437', '6030454', '6030468',
                '6030472', '6030473', '6030474', '6030475', '6030526', 
                '6030527', '6030531', '6030542', '6030623', '6030649', 
                '6030747', '6030905', '605', '60605', '6070106', '60806'
              ]
            },
            02: 
            {
              href: 'sh4About', 
              name: '{about}',
              links: ['20405', '2041601', '20418', '20405', '5100706']
            },
            03: 
            {
              href: 'sh4Plot', 
              name: '{plot}',
              links: ['20410', '20411', '2041407', '2041602']
            },
            04: 
            {
              href: 'sh4Version', 
              name: '{version}',
              links: ['2040501', '50601', '50602', '50603']
            },
            05:
            {
              href: 'sh4Promo',
              path: 'sh4Promo',
              name: '{promo}',
              separ: '{guide}',
              links: ['20404', '50601', '50602', '50603'],
              childs:
              {
                01: {href: 'sh4PromoDisc'   , name: '{promodisc}'},
                02: {href: 'sh4PromoCommerc', name: '{commerc}'  },
                03: {href: 'sh4PromoClothes', name: '{clothes}'  },
                04: {href: 'sh4PromoAnother', name: '{another}'  }
              }
            },
            06:
            {
              href: 'sh4Person',
              path: 'sh4Person',
              name: '{person}',
              links: 
              [
                '2041403', '2041409', 
                '6030436', '6030526', '6030527', '6030623', '6030649', '6030759'
              ],
              childs:
              {
                01: {href: 'sh4PersonMain'  , name: '{basics}'     },
                02: {href: 'sh4PersonVictim', name: '{victimfiles}'}
              }
            },
            07:
            {
              href: 'sh4Harmgen',
              path: 'sh4Harmgen',
              name: '{monster}',
              links: ['2041404', '2041405', '6030747'],
              childs:
              {
                01: {href: 'sh4HarmGenMonster', name: '{monster}'   },
                02: {href: 'sh4HarmGenGhost'  , name: '{ghosts}'    },
                03: {href: 'sh4HarmGenRoom'   , name: '{roomghosts}'},
              }
            },
            08:
            {
              href: 'sh4Weapon',
              path: 'sh4Weapon',
              name: '{weapon}',
              links: ['20409', '20410', '20411', '2041301'],
              childs:
              {
                01: {href: 'sh4WeaponHenry', name: '{weapon_henry}'},
                02: {href: 'sh4WeaponAilin', name: '{weapon_ailin}'}
              }
            },
            09: 
            {
              href: 'sh4Item', 
              name: '{item}',
              links: ['20408', '20410', '20411', '2041301'],
            },
            10:
            {
              href: 'sh4Memo',
              path: 'sh4Memo',
              name: '{memo}',
              links: ['20408', '20409', '20411', '2041301', '6030650', '6030654'],
              childs:
              {
                01: {href: 'sh4MemoNote'    , name: '{notebook}'    },
                02: {href: 'sh4MemoRedDiary', name: '{red_diary}'   },
                03: {href: 'sh4MemoWalter'  , name: '{diary_walter}'},
                04: {href: 'sh4MemoOther'   , name: '{othermemo}'   }
              }
            },
            11:
            {
              href: 'sh4Passage',
              path: 'sh4Passage',
              name: '{passage}',
              legend : 238,
              childs:
              {
                01: 
                {
                  href: 'sh4PassageVvod', 
                  name: '{intro}',
                  links: 
                  [
                    '20408', '20409', '20410', '20413', '2041407', '2041602', '2041704'
                  ]
                },
                02: 
                {href: 'sh4PassageDream', name: '{sh4psg01}'},
                03: 
                {
                  href: 'sh4PassageMetro', 
                  name: '{sh4psg02}',
                  links: 
                  [
                    '6030651', '6030652', '6030655', '6030748', '6030750', 
                    '6030756', '6030757', '6030759'
                  ]
                },
                04: 
                {
                  href: 'sh4PassageForest', 
                  name: '{sh4psg03}',
                  links: ['6030650', '6030656', '6030749']
                },
                05: 
                {
                  href: 'sh4PassagePrison', 
                  name: '{sh4psg04}',
                  links: ['6030657', '6030751', '6030752']
                },
                06: 
                {
                  href: 'sh4PassageBuild', 
                  name: '{sh4psg05}',
                  links: ['6030653', '6030658', '6030754']
                },
                07: { href: 'sh4PassageApp', name: '{sh4psg06}'},
                08: 
                {
                  href: 'sh4PassageHospital', 
                  name: '{sh4psg07}',
                  links: ['6030755', '6030758']
                },
                09: {href: 'sh4PassageMetro2' , name: '{sh4psg08}'},
                10: {href: 'sh4PassageForest2', name: '{sh4psg09}'},
                11: {href: 'sh4PassagePrison2', name: '{sh4psg10}'},
                12: 
                {
                  href: 'sh4PassageBuild2', 
                  name: '{sh4psg11}', 
                  links: ['6030760']
                },
                13: 
                {
                  href: 'sh4PassageApp2', 
                  name: '{sh4psg12}',
                  links: ['6030753', '6030761']
                }
              }
            },
            12: 
            {
              href: 'sh4Ending', 
              name: '{ending}',
              links: ['20411']
            },
            13:
            {
              href: 'sh4Secret',
              path: 'sh4Secret',
              name: '{secret}',
              separ: '{media}',
              childs:
              {
                01: {href: 'sh4SecretThing'  , name: '{weapon_item}', links: ['20408', '20409'         ]},
                02: {href: 'sh4SecretPassage', name: '{rusepassage}', links: ['20411'                  ]},
                03: {href: 'sh4SecretMax'    , name: '{maximum}'    , links: ['20411', '20408', '20409']},
                04: {href: 'sh4SecretOther'  , name: '{other}'                                          }
              }
            },
            14:
            {
              href: 'sh4Gallery',
              path: 'sh4Gallery',
              name: '{gallery}',
              gallery: true,
              links: ['2041705', '50602'],
              childs:
              {
                00: {href: ''                       , name: ''               , separ: '{conceptart}'},
                01: {href: 'sh4GalleryCollag'       , name: '{collag}'                              },
                02: {href: 'sh4GalleryLogo'         , name: '{logotip}'                             },
                03: {href: 'sh4GalleryPerson'       , name: '{person}'                              },
                04: {href: 'sh4GalleryMonster'      , name: '{monster}'                             },
                05: {href: 'sh4GalleryRobbie'       , name: '{robbie}'                              },
                06: {href: 'sh4GalleryDraw'         , name: '{drawing}'      , separ: '{gameart}'   },
                07: {href: 'sh4GalleryPassageScreen', name: '{passagescreen}'                       },
                08: {href: 'sh4GalleryLocation'     , name: '{location}'     , separ: '{manuals}'   },
                09: {href: 'sh4GalleryCrimson'      , name: '{bloodbook}'                           },
                10: {href: 'sh4GalleryIt'           , name: '{shit}'         , separ: '{other}'     },
                11: {href: 'sh4GalleryIcon'         , name: '{icon}'                                },
                12: {href: 'sh4GalleryAvatar'       , name: '{avatar}'                              },
                13: {href: 'sh4GalleryHumor'        , name: '{humor}'                               },
                14: {href: 'sh4GalleryTextures'     , name: '{textures}'     , files: true          }
              }
            },
            15:
            {
              href: 'sh4Audio',
              path: 'sh4Audio',
              name: '{audio}',
              audio: true,
              links: ['50603', '60806'],
              childs:
              {
                01: {href: 'sh4AudioOst' , name: '{ost}'      },
                02: {href: 'sh4AudioCst' , name: '{cst}'      },
                03: {href: 'sh4AudioText', name: '{texts}'    },
                04: {href: 'sh4AudioMidi', name: '{midi}'     },
                05: {href: 'sh4AudioGame', name: '{gameaudio}'}
              }
            },
            16:
            {
              href: 'sh4Video',
              path: 'sh4Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'sh4VideoGeneral'  , name: '{generalvideo}', links: ['20402', '20418']},
                02: {href: 'sh4VideoCutscenes', name: '{cutscenes}'   , links: ['20403', '20411']}
              }
            },
            17:
            {
              href: 'sh4Files',
              path: 'sh4Files',
              name: '{files}',
              files: true,
              childs:
              {
                01: {href: 'sh4FilesLang'   , name: '{translation}', links: ['2041702']},
                02: {href: 'sh4FilesNoDvd'  , name: '{nodvd}'      , links: ['2041701']},
                03: {href: 'sh4FilesTrainer', name: '{trainer}'    , links: ['2041704']},
                04: {href: 'sh4FilesSave'   , name: '{saving}'     , links: ['2041703']},
                05: {href: 'sh4FilesScreen' , name: '{screensaver}', links: ['20414'  ]}
              }
            },
            18: 
            {
              href: 'sh4Article', 
              name: '{article}', 
              separ: '{faq}', 
              article: true,
              links: ['20402', '2041601']
            },
            19: 
            {
              href: 'sh4Problem', 
              name: '{techproblem}',
              links: ['2041701', '2041702']
            }
          }
        },
        05:  // Silent Hill 0
        {
          path: 'sh0',
          nav : 'sh0Nav',
          cnav: 'sh0NavClosed',
          name: '{sh0}',
          mapName: '{sh0_map}',
          anchorName: '{sh0_anchor}',
          cont: 'sh0Content',
          size: 'middlenav',
          childs:
          {
            01: 
            {
              href: 'sh0Info', 
              name: '{info}',
              links: 
              [
                '201', '203', '20606', '301', '50603', '5100708', '5100709', 
                '5110107', '60104'
              ]
            },
            02: 
            {
              href: 'sh0About',
              name: '{about}',
              links: ['20516', '20517']
            },
            03: 
            {
              href: 'sh0Plot', 
              name: '{plot}',
              links: ['20103', '20303', '20510', '2051407']
            },
            04: 
            {
              href: 'sh0Version', 
              name: '{version}', 
              separ: '{guide}'
            },
            05: 
            {
              href: 'sh0Person', 
              name: '{person}',                                            
              links: ['20105', '20305', '2051408', '20606', '30103', '30104']
            },
            06: 
            {
              href: 'sh0HarmGen', 
              name: '{monster}',
              links: ['2051405']
            },
            07: 
            {
              href: 'sh0Weapon', 
              name: '{weapon}',
              links: ['20508', '20510']
            },
            08: 
            {
              href: 'sh0Item', 
              name: '{item}',
              links: ['20507', '20509', '20510']
            },
            09:
            {
              href: 'sh0Memo',
              paht: 'sh0Memo',
              name: '{memo}',
              links: ['20508', '20510'],
              childs:
              {
                01: {href: 'sh0MemoMain' , name: '{notebook}' },
                02: {href: 'sh0MemoOther', name: '{othermemo}'}
              }
            },
            10:
            {
              href: 'sh0Passage',
              path: 'sh0Passage',
              name: '{passage}',
              legend : 239,
              childs:
              {
                01: 
                {
                  href: 'sh0PassageMain', 
                  name: '{intro}',
                  links: 
                  [ 
                    '20507', '20508', '20509', '20511', '20512', '20513', 
                    '2051406', '2051407' 
                  ]
                },
                02: {href: 'sh0PassageFire', name: '{sh0psg1}'},
                03: 
                {
                  href: 'sh0PassageHospital', 
                  name: '{sh0psg2}',
                  links: ['2051102', '2051103']
                },
                04: 
                {
                  href: 'sh0PassagePsich', 
                  name: '{sh0psg3}',
                  links: ['2051104', '2051105']
                },
                05: 
                {
                  href: 'sh0PassageTheater', 
                  name: '{sh0psg4}',
                  links: ['2051106']
                },
                06: 
                {
                  href: 'sh0PassageMotel', 
                  name: '{sh0psg5}',
                  links: ['2051107', '2051108', '2051109']
                },
                07: {href: 'sh0PassageAlterTown', name: '{sh0psg6}'}
              }
            },
            11:
            {
              href: 'sh0Riddle',
              path: 'sh0Riddle',
              name: '{riddle}',
              childs:
              {
                01: {href: 'sh0RiddleMain'    , name: '{table}'     , links: ['20510'], separ: ' '},
                02: {href: 'sh0RiddleBox'     , name: '{kodforbox}' , links: ['2051003']          },
                03: {href: 'sh0RiddleAnatomy' , name: '{anatomy}'   , links: ['2051003']          },
                04: {href: 'sh0RiddleBreath'  , name: '{breath}'    , links: ['2051004']          },
                05: {href: 'sh0RiddleToy'     , name: '{toys}'      , links: ['2051004']          },
                06: {href: 'sh0RiddleLight'   , name: '{projectors}', links: ['2051005']          },
                07: {href: 'sh0RiddleWash'    , name: '{washing}'   , links: ['2051006']          },
                08: {href: 'sh0RiddleCalendar', name: '{calendar}'  , links: ['2051006']          },
                09: {href: 'sh0RiddleFlauros' , name: '{flauros}'   , links: ['2051006']          }
              }
            },
            12: 
            {
              href: 'sh0Ending', 
              name: '{ending}', 
              links: ['20508', '20509', '20510']
            },
            13:
            {
              href: 'sh0Secret',
              path: 'sh0Secret',
              name: '{secret}',
              separ: '{media}',
              links: ['20507', '20508', '20510'],
              childs:
              {
                01: {href: 'sh0SecretOption', name: '{secretoption}'},
                02: {href: 'sh0SecretBonus' , name: '{tituls}'      }
              }
            },
            14:
            {
              href: 'sh0Gallery',
              path: 'sh0Gallery',
              name: '{gallery}',
              gallery: true,
              links: ['50603'],
              childs:
              {
                00: {href: ''                       , name: ''           , separ: '{conceptart}'},
                01: {href: 'sh0GalleryCollag'       , name: '{collag}'                          },
                02: {href: 'sh0GalleryLogo'         , name: '{logotip}'                         },
                03: {href: 'sh0GalleryPoster'       , name: '{poster}'                          },
                04: {href: 'sh0GalleryDraw'         , name: '{drawing}'                         },
                05: {href: 'sh0GalleryMonster'      , name: '{monster}'                         },
                06: {href: 'sh0GalleryLocation'     , name: '{location}' , separ: '{gameart}'   },
                07: {href: 'sh0GalleryPassageScreen', name: '{passagescreen}'                   },
                08: {href: 'sh0GallerySh0CmdSh1'    , name: '{sh0cmdsh1}', separ: '{other}'     },
                09: {href: 'sh0GalleryIcon'         , name: '{icon}'                            }
              }
            },
            15:
            {
              href: 'sh0Audio',
              path: 'sh0Audio',
              name: '{audio}',
              audio: true,
              links: ['50603'],
              childs:
              {
                01: {href: 'sh0AudioOst' , name: '{ost}'  },
                02: {href: 'sh0AudioCst' , name: '{cst}'  },
                03: {href: 'sh0AudioText', name: '{texts}'}
              }
            },
            16:
            {
              href: 'sh0Video',
              path: 'sh0Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'sh0VideoGeneral', name: '{generalvideo}', links: ['20502']}
              }
            },
            17: 
            {
              href: 'sh0Article', 
              name: '{article}', 
              separ: '{faq}', 
              article: true,
              links: ['20502']
            },
            18: {href: 'sh0Chit', name: '{sh0chitkod}'}
          }
        },
        06:  // Silent Hill 5
        {
          path: 'sh5',
          nav : 'sh5Nav',
          cnav: 'sh5NavClosed',
          name: '{sh5}',
          mapName: '{sh5_map}',
          anchorName: '{sh5_anchor}',
          cont: 'sh5Content',
          size: 'middlenav',
          childs:
          {
            01: 
            {
              href: 'sh5Info',
              name: '{info}',
              links: 
              [
                '205', '401', '50603', '5100710', '5100711', '5110108', '5110205', 
                '51103', '6070103', '6070107', '60705'
              ]
            },
            02: 
            {
              href: 'sh5About', 
              name: '{about}',
              links: ['206201', '206202', '20622', '5100710', '5100711']
            },
            03: 
            {
              href: 'sh5Plot', 
              name: '{plot}',
              links: ['20614','2061808', '2062003']
            },
            04: 
            {
              href: 'sh5Version', 
              name: '{version}',
              links: ['2060501']
            },
            05:
            {
              href: 'sh5Promo',
              path: 'sh5Promo',
              name: '{promo}',
              separ: '{guide}',
              links: ['20604'],
              childs:
              {
                01: {href: 'sh5PromoVersion', name: '{promoversion}'},
                02: {href: 'sh5PromoOther'  , name: '{another}'     }
              }
            },
            06: 
            {
              href: 'sh5Person', 
              name: '{person}',
              links: ['20613','2061803']
            },
            07: 
            {
              href: 'sh5HarmGen', 
              name: '{monster}',
              links: ['2061804', '5110205', '6070103']
            },
            08: 
            {
              href: 'sh5Location', 
              name: '{location}',
              links: ['2061805']
            },
            09: 
            {
              href: 'sh5Weapon', 
              name: '{weapon}',
              links: ['20610', '20612', '2061702']
            },
            10: 
            {
              href: 'sh5Item', 
              name: '{item}',
              links: ['20609', '20611', '20612', '2061701', '2061702']
            },
            11:
            {
              href: 'sh5Picture',
              path: 'sh5Picture',
              name: '{picphoto}',
              links: ['20612', '20613', '2061703'],
              childs:
              {
                01: {href: 'sh5PictureDraw' , name: '{drawpic}'},
                02: {href: 'sh5PicturePhoto', name: '{photo}'  }
              }
            },
            12: 
            {
              href: 'sh5Memo', 
              name: '{memo}',
              links: ['20611', '20613'],
            },
            13:
            {
              href: 'sh5Diary',
              path: 'sh5Diary',
              name: '{diary}',
              links: ['20606', '20611', '20612', '2062103'],
              childs:
              {
                01: {href: 'sh5DiaryAlex'  , name: '{diary_alex}' },
                02: {href: 'sh5DiaryElle'  , name: '{diary_elle}' },
                03: {href: 'sh5DiaryDeputy', name: '{diary_wiler}'}
              }
            },
            14:
            {
              href: 'sh5Passage',
              path: 'sh5Passage',
              name: '{passage}',
              legend : 238,
              childs:
              {
                01: 
                {
                  href: 'sh5PassageMain', 
                  name: '{intro}',
                  links: 
                  [
                    '20609', '20610', '20611', '20615', '20616', '20617', 
                    '2061808',  '2062003', '2062102'
                  ],
                },
                02: {href: 'sh5PassageHospital', name: '{sh5psg01}'},
                03: 
                { 
                  href: 'sh5PassageLost', 
                  name: '{sh5psg02}', 
                  links: ['2061502','2061702']
                },
                04: 
                {
                  href: 'sh5PassageHotel', 
                  name: '{sh5psg03}', 
                  links: ['2061503']
                },
                05: 
                {
                  href: 'sh5PassagePolice', 
                  name: '{sh5psg04}', 
                  links: ['2061504']
                },
                06: {href: 'sh5PassageSewer', name: '{sh5psg05}'},
                07: {href: 'sh5PassageHell' , name: '{sh5psg06}'},
                08: 
                {
                  href: 'sh5PassageHall', 
                  name: '{sh5psg07}', 
                  links: ['2061505']
                },
                09: {href: 'sh5PassageAttic'   , name: '{sh5psg08}'},
                10: {href: 'sh5PassageDarktime', name: '{sh5psg09}'},
                11: 
                {
                  href: 'sh5PassagePrison', 
                  name: '{sh5psg10}', 
                  links: ['2061503','20616']
                },
                12: 
                {
                  href: 'sh5PassageAlterPrison', 
                  name: '{sh5psg11}', 
                  links: ['2061506']
                },
                13: 
                {
                  href: 'sh5PassageChurch', 
                  name: '{sh5psg12}', 
                  links: ['2061507','20616']
                },
                14: 
                {
                  href: 'sh5PassageUnder', 
                  name: '{sh5psg13}', 
                  links: ['2061508','2061509','20616']
                }
              }
            },
            15:
            {
              href: 'sh5Riddle',
              path: 'sh5Riddle',
              name: '{riddle}',
              childs:
              {
                01: 
                {
                  href: 'sh5RiddleMain', 
                  name: '{table}', 
                  separ: ' ', 
                  links: ['20614']
                },
                02: 
                {
                  href: 'sh5RiddleCoffin', 
                  name: '{coffin}', 
                  links: ['2061403']
                },
                03: 
                {
                  href: 'sh5RiddleWire', 
                  name: '{wires}',
                  links: ['2061404', '2061411']
                },
                04: 
                {
                  href: 'sh5RiddleSafe', 
                  name: '{policeseif}',
                  links: ['2061404']
                },
                05: 
                {
                  href: 'sh5RiddleEmblem', 
                  name: '{emblemsheperd}',
                  links: ['2061408']
                },
                06: 
                {
                  href: 'sh5RiddlePrison', 
                  name: '{prison}',
                  links: ['2061411']
                },
                07: 
                {
                  href: 'sh5RiddleOrgan', 
                  name: '{organ}',
                  links: ['2061413']
                },
                08: 
                {
                  href: 'sh5RiddleFamily', 
                  name: '{families}',
                  links: ['2061414']
                },
                09: 
                {
                  href: 'sh5RiddleSheperd', 
                  name: '{familiysheperd}',
                  links: ['2061414']
                }
              }
            },
            16: 
            {
              href: 'sh5Ending', 
              name: '{ending}',
              links: ['20614']
            },
            17:
            {
              href: 'sh5Secret',
              path: 'sh5Secret',
              name: '{secret}',
              separ: '{media}',
              childs:
              {
                01: 
                {
                  href: 'sh5SecretSuit', 
                  name: '{suits}',
                  links: ['20610', '20614', '20616']
                },
                02: 
                {
                  href: 'sh5SecretWeapon', 
                  name: '{weapon}',
                  links: ['20609', '20614']
                },
                03: 
                {
                  href: 'sh5SecretVideo', 
                  name: '{rolik}',
                  links: ['20611', '20614', '20616']
                },
                04: 
                {
                  href: 'sh5SecretProgress', 
                  name: '{progress}',
                  links: ['20614']
                }
              }
            },
            18:
            {
              href: 'sh5Gallery',
              path: 'sh5Gallery',
              name: '{gallery}',
              gallery: true,
              links: ['20611', '5110205', '6070103', '60705'],
              childs:
              {
                00: {href: ''                       , name: ''               , separ: '{conceptart}'},
                01: {href: 'sh5GalleryCollag'       , name: '{collag}'                              },
                02: {href: 'sh5GalleryLogo'         , name: '{logotip}'                             },
                03: {href: 'sh5GalleryPerson'       , name: '{person}'                              },
                04: {href: 'sh5GalleryMonster'      , name: '{monster}'                             },
                05: {href: 'sh5GalleryLocation'     , name: '{location}'     , separ: '{gameart}'   },
                06: {href: 'sh5GalleryEarlier'      , name: '{earlier}'                             },
                07: {href: 'sh5GalleryAboutScreen'  , name: '{aboutscreen}'                         },
                08: {href: 'sh5GalleryPassageScreen', name: '{passagescreen}'                       }
              }
            },
            19:
            {
              href: 'sh5Audio',
              path: 'sh5Audio',
              name: '{audio}',
              audio: true,
              links: ['50603'],
              childs:
              {
                01: {href: 'sh5AudioOst' , name: '{ost}'  },
                02: {href: 'sh5AudioCst' , name: '{cst}'  },
                03: {href: 'sh5AudioText', name: '{texts}'}
              }
            },
            20:
            {
              href: 'sh5Video',
              path: 'sh5Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: 
                {
                  href: 'sh5VideoGeneral', 
                  name: '{generalvideo}',
                  links: ['20602', '2062002', '20622'],
                },
                02: 
                {
                  href: 'sh5VideoReview', 
                  name: '{reviews}',
                  links: ['20602', '2062001', '20622'],
                },
                03: 
                {
                  href: 'sh5VideoGame', 
                  name: '{cutscenes}',
                  links: ['20603', '20614']
                }
              }
            },
            21:
            {
              href: 'sh5Files',
              path: 'sh5Files',
              name: '{files}',
              files: true,
              childs:
              {
                01: 
                {
                  href: 'sh5FilesTrainer', 
                  name: '{trainer}',
                  links: ['20614', '2062102']
                },
                02: 
                {
                  href: 'sh5FilesSave', 
                  name: '{saving}',
                  links: ['20614', '2062101']
                },
                03: 
                {
                  href: 'sh5FilesOther', 
                  name: '{other}',
                  links: ['20611']
                }
              }
            },
            22: 
            {
              href: 'sh5Article', 
              name: '{article}', 
              article: true,
              links: ['20602', '2062001', '2062002', '5100710', '5100711']
            }
          }
        },
        07:  // Silent Hill Shattered Memories
        {
          path: 'sh7',
          nav : 'sh7Nav',
          cnav: 'sh7NavClosed',
          name: '{sh7}',
          mapName: '{sh7_map}',
          anchorName: '{sh7_anchor}',
          cont: 'sh7Content',
          size: 'middlenav',
          childs:
          {
            01: 
            {
              href: 'sh7Info', 
              name: '{info}',
              links: ['201', '50603', '5100711', '5100712', '5110109']
            },
            02: 
            {
              href: 'sh7About', 
              name: '{about}',
              links: ['20718', '5100711', '5100712']
            },
            03: 
            {
              href: 'sh7Plot', 
              name: '{plot}',
              links: ['20711', '2071701']
            },
            04: 
            {
              href: 'sh7Version', 
              name: '{version}',
              links: ['20705']
            },
            05:
            {
              href: 'sh7Promo',
              path: 'sh7Promo',
              name: '{promo}',
              separ: '{guide}',
              links: ['20704', '2071507', '50603'],
              childs:
              {
                01: {href: 'sh7PromoVersion', name: '{promoversion}'},
                02: {href: 'sh7PromoCommerc', name: '{commerc}'     },
                03: {href: 'sh7PromoOther'  , name: '{another}'     }
              }
            },
            06: 
            {
              href: 'sh7Person', 
              name: '{person}',
              links: ['20105', '20714', '2071503', '2071504']
            },
            07: 
            {
              href: 'sh7HarmGen', 
              name: '{monster}',
              links: ['20714', '2071505']
            },
            08: 
            {
              href: 'sh7Memento', 
              name: '{memento}',
              links: ['20709', '20711']
            },
            09:
            {
              href: 'sh7Message',
              path: 'sh7Message',
              name: '{message}',
              links: ['20710', '20711', '20714'],
              childs:
              {
                01: {href: 'sh7MessageEho'   , name: '{messageeho}'   },
                02: {href: 'sh7MessageSimple', name: '{messagesimple}'},
                03: {href: 'sh7MessageOther' , name: '{messageother}' }
              }
            },
            10: 
            {
              href: 'sh7Phone', 
              name: '{phone}',
              links: ['20709', '20711', '20714'],
            },
            11:
            {
              href: 'sh7Passage',
              path: 'sh7Passage',
              name: '{passage}',
              legend: 93,
              childs:
              {
                01: 
                {
                  href: 'sh7PassageMain', 
                  name: '{intro}',
                  links: ['20709', '20710', '20712','20713', '20714', '2071701', '20719'],
                },
                02: {href: 'sh7PassageWelcome'   , name: '{sh7psg01}'},
                03: {href: 'sh7Passage1Nightmare', name: '{sh7psg02}'},
                04: {href: 'sh7PassageWood'      , name: '{sh7psg03}'},
                05: 
                {
                  href: 'sh7Passage2Nightmare', 
                  name: '{sh7psg04}',
                  links: ['2071202']
                },
                06: 
                {
                  href: 'sh7PassageSchool', 
                  name: '{sh7psg05}',
                  links: ['2071203', '2071204', '2071205']
                },
                07: {href: 'sh7Passage3Nightmare', name: '{sh7psg06}'},
                08: 
                {
                  href: 'sh7PassageBalkan', 
                  name: '{sh7psg07}',
                  links: ['2071206']
                },
                09: {href: 'sh7Passage4Nightmare', name: '{sh7psg08}'},
                10: {href: 'sh7PassageNighting'  , name: '{sh7psg09}'},
                11: 
                {
                  href: 'sh7Passage5Nightmare', 
                  name: '{sh7psg10}',
                  links: ['2071207']
                },
                12: {href: 'sh7PassageToluca'    , name: '{sh7psg11}'},
                13: {href: 'sh7Passage6Nightmare', name: '{sh7psg12}'},
                14: {href: 'sh7PassageLake' , name: '{sh7psg13}'},
                15: {href: 'sh7PassageOrfei', name: '{sh7psg14}'}
              }
            },
            12:
            {
              href: 'sh7Riddle',
              path: 'sh7Riddle',
              name: '{riddle}',
              childs:
              {
                01: 
                {
                  href: 'sh7RiddleMain', 
                  name: '{table}', 
                  separ: ' ',
                  links: ['20711']
                },
                02: {href: 'sh7RiddlePiano'      , name: '{piano}'       , links: ['2071105']},
                03: {href: 'sh7RiddleClass'      , name: '{artclass}'    , links: ['2071106']},
                04: {href: 'sh7RiddlePlanetarium', name: '{planetarium}' , links: ['2071106']},
                05: {href: 'sh7RiddleDirector'   , name: '{directorroom}', links: ['2071106']},
                06: {href: 'sh7RiddleBridge'     , name: '{bridgeriddle}', links: ['2071108']},
                07: {href: 'sh7RiddleAvtomat'    , name: '{avtomatcud}'  , links: ['2071111']}
              }
            },
            13: 
            {
              href: 'sh7Ending', 
              name: '{ending}', 
              links: ['20711', '20714'],
            },
            14:
            {
              href: 'sh7Profile',
              path: 'sh7Profile',
              name: '{profile}',
              separ: '{media}',
              links: ['20711', '20713'],
              childs:
              {
                01: {href: 'sh7ProfileScales'  , name: '{scales}'  },
                02: {href: 'sh7ProfileBehavior', name: '{behavior}'},
                03: {href: 'sh7ProfilePsich'   , name: '{psich}'   }
              }
            },
            15:
            {
              href: 'sh7Gallery',
              path: 'sh7Gallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                00: {href: ''                         , name: ''          , separ: '{conceptart}'},
                01: {href: 'sh7GalleryCollag'         , name: '{collag}'                         },
                02: {href: 'sh7GalleryLogo'           , name: '{logotip}'                        },
                03: {href: 'sh7GalleryPerson'         , name: '{person}'  , separ: '{variant}'   },
                04: {href: 'sh7GalleryVariantPerson'  , name: '{person}'                         },
                05: {href: 'sh7GalleryVariantHarmgen' , name: '{creatures}'                      },
                06: {href: 'sh7GalleryVariantLocation', name: '{location}', separ: '{manuals}'   },
                07: {href: 'sh7GalleryWiiManual'      , name: '{wiimanual}'                      }
              }
            },
            16:
            {
              href: 'sh7Audio',
              path: 'sh7Audio',
              name: '{audio}',
              audio: true,
              links: ['50603'],
              childs:
              {
                01: {href: 'sh7AudioOst' , name: '{ost}'  },
                02: {href: 'sh7AudioCst' , name: '{cst}'  },
                03: {href: 'sh7AudioText', name: '{texts}'}
              }
            },
            17:
            {
              href: 'sh7Video',
              path: 'sh7Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'sh7VideoGame', name: '{cutscenes}', links: ['50611'],}
              }
            },
            18: 
            {
              href: 'sh7Article', 
              name: '{article}', 
              separ: '{faq}', 
              article: true,
              links: ['20702', '5100711', '5100712']
            },
            19: {href: 'sh7Emul', name: '{emulation}'}
          }
        },
        08:  // Silent Hill 8
        {
          path: 'sh8',
          nav : 'sh8Nav',
          cnav: 'sh8NavClosed',
          name: '{sh8}',
          mapName: '{sh8_map}',
          anchorName: '{sh8_anchor}',
          cont: 'sh8Content',
          size: 'middlenav',
          childs:
          {
            01: 
            {
              href: 'sh8Info', 
              name: '{info}',
              links: ['5100712', '5100713', '5110110', '60105', '6070105']
            },
            02: 
            {
              href: 'sh8About', 
              name: '{about}',
              links: ['2081501', '2081502', '20816', '5100712', '5100713']
            },
            03: 
            {
              href: 'sh8Plot', 
              name: '{plot}',
              links: ['20809', '2081503']
            },
            04: 
            {
              href: 'sh8Version', 
              name: '{version}',
              links: ['20805']
            },
            05:
            {
              href: 'sh8Promo',
              path: 'sh8Promo',
              name: '{promo}',
              separ: '{guide}',
              links: ['20804'],
              childs:
              {
                01: {href: 'sh8PromoBonus'  , name: '{bonus}'  },
                02: {href: 'sh8PromoCommerc', name: '{commerc}'}
              }
            },
            06: 
            {
              href: 'sh8Person', 
              name: '{person}', 
              links: ['20804', '2081201', '2081303']
            },
            07: 
            {
              href: 'sh8Harmgen', 
              name: '{monster}',
              links: ['2081304', '6070105']
            },
            08: 
            {
              href: 'sh8Weapon', 
              name: '{weapon}',
              links: ['2081203']
            },
            09:
            {
              href: 'sh8Passage',
              path: 'sh8Passage',
              name: '{passage}',
              legend : 236,
              links: ['20803', '20806', '20807', '20808', '20810', '20811', '20812', '2081305', '2081503', '60105'],
              childs:
              {
                01: {href: 'sh8PassageMain'     , name: '{intro}'  },
                02: {href: 'sh8PassageDevil'    , name: '{sh8psg1}'},
                03: {href: 'sh8PassageCentury'  , name: '{sh8psg2}'},
                04: {href: 'sh8PassageMonastery', name: '{sh8psg3}'},
                05: {href: 'sh8PassagePrison'   , name: '{sh8psg4}'}
              }
            },
            10: 
            {
              href: 'sh8Quest', 
              name: '{quest}',
              links: ['20809','2081201']
            },
            11: 
            {
              href: 'sh8Ending', 
              name: '{ending}',
              links: ['20809', '2081204']
            },
            12:
            {
              href: 'sh8Secret',
              path: 'sh8Secret',
              name: '{secret}',
              separ: '{media}',
              childs:
              {
                01: {href: 'sh8SecretGallery' , name: '{gallery}' , links: ['20810', '20813']},
                02: {href: 'sh8SecretCollect' , name: '{artefact}', links: ['20809'         ]},
                03: {href: 'sh8SecretWeapon'  , name: '{weapon}'  , links: ['20808'         ]},
                04: {href: 'sh8SecretProgress', name: '{progress}', links: ['20809', '20810']},
              }
            },
            13:
            {
              href: 'sh8Gallery',
              path: 'sh8Gallery',
              name: '{gallery}',
              links: ['2081201', '6070105'],
              gallery: true,
              childs:
              {
                00: {href: ''                  , name: ''          , separ: '{conceptart}'},
                01: {href: 'sh8GalleryCollag'  , name: '{collag}'                         },
                02: {href: 'sh8GalleryLogo'    , name: '{logotip}'                        },
                03: {href: 'sh8GalleryPerson'  , name: '{person}'                         },
                04: {href: 'sh8GalleryMonster' , name: '{monster}', separ: '{gameart}'    },
                05: {href: 'sh8GalleryLocation', name: '{location}'                       }
              }
            },
            14:
            {
              href: 'sh8Audio',
              path: 'sh8Audio',
              name: '{audio}',
              audio: true,
              childs:
              {
                01: {href: 'sh8AudioOst' , name: '{ost}'  },
                02: {href: 'sh8AudioCst' , name: '{cst}'  },
                03: {href: 'sh8AudioText', name: '{texts}'}
              }
            },
            15:
            {
              href: 'sh8Video',
              path: 'sh8Video',
              name: '{video}',
              video: true,
              childs:
              {
                01: 
                {
                  href: 'sh8VideoGeneral', 
                  name: '{generalvideo}', 
                  links: ['20802', '2081502', '20816']
                },
                02: 
                {
                  href: 'sh8VideoReview', 
                  name: '{reviews}',
                  links: ['20802', '2081501', '20816']
                },
                03: 
                {
                  href: 'sh8VideoGame', 
                  name: '{cutscenes}',
                  links: ['20803', '20809']
                }
              }
            },
            16: 
            {
              href: 'sh8Article', 
              name: '{article}', 
              article: true,
              links: ['20802', '2081501', '2081502', '5100712', '5100713']
            }
          }
        },
        09:  // Silent Hill 9
        {
          path: 'sh9',
          nav : 'sh9Nav',
          cnav: 'sh9NavClosed',
          name: '{sh9}',
          cont: 'sh9Content',
          size: 'middlenav',
          childs:
          {
            01: {href: 'sh9Info'   , name: '{info}'   , separ: '{sh9pt}'},
            02: {href: 'sh9Passage', name: '{passage}'                  },
            03: {href: 'sh9Script' , name: '{script}' , separ: '{media}'},
            04:
            {
              href: 'sh9Gallery',
              path: 'sh9Gallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'sh9GalleryConcept', name: '{conceptart}'},
                02: {href: 'sh9GalleryScreen' , name: '{screen}'    }
              }
            }
          }
        }
      }
    },
    3: //Мобильная серия
    {
      path: 'mobile',
      name: '{main_mobile}',
      mapName: '{main_mobile_map}',
      cont:
      {
        path: '',
        nav : 'mobileNavigationFull',
        cont: 'mobileContent'
      },
      childs:
      {
        01:  // Play Novell
        {
          path: 'shPN',
          nav : 'shPNNav',
          cnav: 'shPNNavClosed',
          name: '{playnovell}',
          cont: 'shPNContent',
          childs:
          {
            01: 
            {
              href: 'shPNInfo', 
              name: '{info}',
              links: 
              [
                '201', '203', '205', '401', '50803', '50904', '60601', '6030601'
              ]
            },
            02: 
            {
              href: 'shPNVersion', 
              name: '{version}', 
              separ: '{guide}',
              links: ['20104']
            },
            03: 
            {
              href: 'shPNAlessaNotes', 
              name: '{alessanotes}',
              links: ['20105', '20109', '20305', '20505', '6030602']
            },
            04: 
            {
              href: 'shPNCards', 
              name: '{cards}', 
              separ: '{media}',
              links: ['20105', '20112', '20114', '20305', '20505', '50904']
            },
            05:
            {
              href: 'shPNGallery',
              path: 'shPNGallery',
              name: '{gallery}',
              gallery: true,
              links: ['20114'],
              childs:
              {
                01: {href: 'shPNGalleryConcept', name: '{conceptart}'},
                02: {href: 'shPNGalleryScreen' , name: '{screen}'    }
              }
            },
            06:
            {
              href: 'shPNAudio',
              path: 'shPNAudio',
              name: '{audio}',
              audio: true,
              links: ['20115'],
              childs:
              {
                01: {href: 'shPNAudioCst' , name: '{cst}'      },
                02: {href: 'shPNAudioGame', name: '{gameaudio}'}
              }
            },
            07: {href: 'shPNVideo', name: '{video}', video: true },
            08: 
            {
              href: 'shPNFiles', 
              name: '{files}', 
              files: true,
              links: ['2011701']
            },
            09: {href: 'shPNArticle', name: '{article}', article: true}
          }
        },
        02:  // Arcade
        {
          path: 'shA',
          nav : 'shANav',
          cnav: 'shANavClosed',
          name: '{arcade}',
          cont: 'shAContent',
          childs:
          {
            01: {href: 'shAInfo'    , name: '{info}'    , separ: '{guide}'},
            02: {href: 'shAPerson'  , name: '{person}'                    },
            03: {href: 'shAHarmGen' , name: '{monster}'                   },
            04: {href: 'shALocation', name: '{location}', separ: '{media}'},
            05:
            {
              href: 'shAGallery',
              path: 'shAGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'shAGalleryLogo'     , name: '{logotip}'  },
                02: {href: 'shAGalleryScreen'   , name: '{screen}'   },
                03: {href: 'shAGalleryAnimation', name: '{animation}'},
              }
            },
            06: 
            {
              href: 'shAAudio', 
              name: '{audio}', 
              audio: true,
              links: ['50603']
            },
            07: {href: 'shAVideo', name: '{video}', video: true},
            08: {href: 'shAFiles', name: '{files}', files: true}
          }
        },
        03:  // Mobile DX
        {
          path: 'shDX',
          nav : 'shDXNav',
          cnav: 'shDXNavClosed',
          name: '{mobiledx}',
          cont: 'shDXContent',
          childs:
          {
            01: {href: 'shDXInfo'  , name: '{info}'  , separ: '{media}'},
            02: {href: 'shDXScreen', name: '{screen}', gallery: true    }
          }
        },
        04:  // Orphan
        {
          path: 'shO',
          nav : 'shONav',
          cnav: 'shONavClosed',
          name: '{orphan}',
          cont: 'shOContent',
          childs:
          {
            01: 
            {
              href: 'shOInfo', 
              name: '{info}',
              links: ['306', '307']
            },
            02: {href: 'shOPlot'   , name: '{plot}'   , separ: '{guide}'},
            03: {href: 'shOPassage', name: '{passage}', separ: '{media}'},
            04:
            {
              href: 'shOGallery',
              path: 'shOGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'shOGalleryLeaf'  , name: '{leaf}'   },
                02: {href: 'shOGalleryLogo'  , name: '{logotip}'},
                03: {href: 'shOGalleryScreen', name: '{screen}' }
              }
            },
            05: {href: 'shOFiles', name: '{files}', files: true}
          }
        },
        05:  // Escape
        {
          path: 'shE',
          nav : 'shENav',
          cnav: 'shENavClosed',
          name: '{escape}',
          cont: 'shEContent',
          childs:
          {
            01: {href: 'shEInfo'  , name: '{info}'  , separ: '{media}'},
            02:
            {
              href: 'shEGallery',
              path: 'shEGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'shEGalleryLeaf'    , name: '{leaf}'   },
                02: {href: 'shEGalleryLogo'    , name: '{logotip}'},
                03: {href: 'shEGalleryScreen'  , name: '{screen}' }
              }
            },
            03: {href: 'shEVideo' , name: '{video}' , video  : true}
          }
        },
        06:  // Mobile 2
        {
          path: 'shM2',
          nav : 'shM2Nav',
          cnav: 'shM2NavClosed',
          name: '{mobile2}',
          cont: 'shM2Content',
          childs:
          {
            01: 
            {
              href: 'shM2Info', 
              name: '{info}', 
              separ: '{guide}',
              links: ['304', '307']
            },
            02: {href: 'shM2Passage', name: '{passage}', separ: '{media}'},
            03:
            {
              href: 'shM2Gallery',
              path: 'shM2Gallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'shM2GalleryConcept', name: '{conceptart}'},
                02: {href: 'shM2GalleryLogo'   , name: '{logotip}'   },
                03: {href: 'shM2GalleryScreen' , name: '{screen}'    }
              }
            }
          }
        },
        07:  // Mobile 3
        {
          path: 'shM3',
          nav : 'shM3Nav',
          cnav: 'shM3NavClosed',
          name: '{mobile3}',
          cont: 'shM3Content',
          childs:
          {
            01: 
            {
              href: 'shM3Info', 
              name: '{info}', 
              separ: '{guide}',
              links: ['304', '306']
            },
            02: {href: 'shM3Passage', name: '{passage}', separ: '{media}'     },
            03: {href: 'shM3Screen' , name: '{screen}' , gallery: true},
            04: {href: 'shM3Files'  , name: '{files}'  , files: true  }
          }
        },
        08:  // Book Of Memories
        {
          path: 'shBM',
          nav : 'shBMNav',
          cnav: 'shBMNavClosed',
          name: '{bookmem}',
          cont: 'shBMContent',
          childs:
          {
            01: {href: 'shBMInfo'   , name: '{info}'             },
            02: {href: 'shBMVersion', name: '{version}', separ: '{guide}'},
            03:
            {
              href: 'shBMHero',
              path: 'shBMHero',
              name: '{hero}',
              childs:
              {
                01: {href: 'shBMHeroProfile'  , name: '{heroprofile}'},
                02: {href: 'shBMHeroAbility'  , name: '{ability}'    }
              }
            },
            04: {href: 'shBMPerson' , name: '{person}'           },
            05:
            {
              href: 'shBMHarmgen',
              path: 'shBMHarmgen',
              name: '{monster}',
              gallery: true,
              childs:
              {
                01: {href: 'shBMHarmgenMain' , name: '{creatures}'},
                02: {href: 'shBMHarmgenGuard', name: '{guards}'   }
              }
            },
            06:
            {
              href: 'shBMLocation',
              path: 'shBMLocation',
              name: '{location}',
              tree: true,
              childs:
              {
                01: {href: 'shBMLocationRoom'    , name: '{rooms}'   , header: true},
                02: {href: 'shBMLocationDamned'  , name: '{damneds}'               },
                03: {href: 'shBMLocationTreasury', name: '{treasuries}'            }
              }
            },
            07: {href: 'shBMWeapon', name: '{weapon}'          },
            08:
            {
              href: 'shBMItem',
              path: 'shBMItem',
              name: '{item}',
              childs:
              {
                01: {href: 'shBMItemArtefact'  , name: '{artefact}' },
                02: {href: 'shBMItemThing'     , name: '{thing}'    },
                03: {href: 'shBMItemAccessory' , name: '{accessory}'},
              }
            },
            09: {href: 'shBMMemo'       , name: '{memo}'       },
            10: {href: 'shBMMarket'     , name: '{market}'     },
            11: {href: 'shBMValtMission', name: '{valtmission}'},
            12: {href: 'shBMTrap'       , name: '{traps}'      },
            13: {href: 'shBMRiddle'     , name: '{riddle}'     },
            14: {href: 'shBMEnding'     , name: '{ending}'     },
            15:
            {
              href: 'shBMSecret',
              path: 'shBMSecret',
              name: '{secret}',
              separ: '{media}',
              childs:
              {
                01: {href: 'shBMSecretWeapon' , name: '{weapon}' },
                02: {href: 'shBMSecretBedroom', name: '{bedroom}'},
                03: {href: 'shBMSecretTrophy' , name: '{trophy}' }
              }
            },
            16:
            {
              href: 'shBMGallery',
              path: 'shBMGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                00: {href: ''                  , name: ''         , separ: '{conceptart}'},
                01: {href: 'shBMGalleryCollag' , name: '{collag}'                        },
                02: {href: 'shBMGalleryLogo'   , name: '{logotip}'                       },
		03: {href: 'shBMGalleryMonster', name: '{monster}', separ: '{gameart}'   },
                04: {href: 'shBMGalleryScreen' , name: '{screen}' , separ: '{other}'     },
                05: {href: 'shBMGalleryHumor'  , name: '{humor}'                         }
              }
            },
            17:
            {
              href: 'shBMAudio',
              path: 'shBMAudio',
              name: '{audio}',
              audio: true,
              childs:
              {
                01: {href: 'shBMAudioOst'  , name: '{ost}'  },
                02: {href: 'shBMAudioText' , name: '{texts}'}
              }
            },
            18:
            {
              href: 'shBMVideo',
              path: 'shBMVideo',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'shBMVideoReview', name: '{reviews}'}
              }
            }
          }
        },
        09:  // Alhemilla Mod
        {
          path: 'shAM',
          nav : 'shAMNav',
          cnav: 'shAMNavClosed',
          name: '{alchemillamod}',
          cont: 'shAMContent',
          separ: '{fangames}',
          childs:
          {
            01: {href: 'shAMInfo', name: '{info}', separ: '{media}'},
            02:
            {
              href: 'shAMGallery',
              path: 'shAMGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'shAMGalleryScreen', name: '{screen}'},
                02: {href: 'shAMGalleryMaps'  , name: '{maps}'  },
              }
            },
            03: {href: 'shAMMusic'    , name: '{music}'    },
            04: {href: 'shAMInterview', name: '{interview}'}
          }
        }
      }
    },
    4:  //Movies
    {
      path: 'movies',
      name: '{main_movies}',
      cont:
      {
        path: '',
        nav : 'moviesNavigationFull',
        cont: 'moviesContent'
      },
      childs:
      {
        01:  //Silent Hill The Movie
        {
          path: 'shM',
          nav : 'shMNav',
          cnav: 'shMNavClosed',
          name: '{shmovie}',
          shortName: '{shmovie_short}',
          cont: 'shMContent',
          childs:
          {
            01: 
            {
              href: 'shMInfo', 
              name: '{info}',
              links: 
              [
                '201', '206', '301', '50802', '5100707', '5110205', '60308',
                '6070103', '6070104', '60702', '60705', '60706'
              ]
            },
            02: 
            {
              href: 'shMAbout', 
              name: '{about}',
              links: ['4011101', '4011102', '40113']
            },
            03:
            {
              href: 'shMPlot', 
              name: '{plot}',
              links: ['4010905', '4011104', '6030801', '6030804']
            },
            04: 
            {
              href: 'shMMaking', 
              name: '{making}',
              links: 
              [
                '4010906', '4010907', '4010908', '4010909', '4011102', '4011201', 
                '5100707'
              ]
            },
            05: 
            {
              href: 'shMVersion', 
              name: '{version}',
              links: ['40106']
            },
            06: 
            {
              href: 'shMPromo', 
              name: '{booklet}', 
              separ: '{guide}',
              links: ['40105', '4010910', '4011201', '4011202']
            },
            07: 
            {
              href: 'shMPerson', 
              name: '{actor}',
              links: ['6030802']
            },
            08: 
            {
              href: 'shMAvtor', 
              name: '{avtor}', 
              separ: '{media}',
              links: ['510']
            },
            09:
            {
              href: 'shMGallery',
              path: 'shMGallery',
              name: '{gallery}',
              gallery: true,
              links: ['4011203', '4011204', '4011205'],
              childs:
              {
                00: {href: ''                    , name: ''               , separ: '{conceptart}'},
                01: {href: 'shMGalleryCollag'    , name: '{collag}'                              },
                02: {href: 'shMGalleryPoster'    , name: '{poster}'                              },
                03: {href: 'shMGalleryLogo'      , name: '{logotip}'      , separ: '{filmart}'   },
                04: {href: 'shMGalleryScreen'    , name: '{shots}'                               },
                05: {href: 'shMGalleryPlotScreen', name: '{plotscreen}'   , separ: '{filming}'   },
                06: {href: 'shMGalleryPhoto'     , name: '{photoshooting}'                       },
                07: {href: 'shMGalleryRequisite1', name: '{requisite1}'                          },
                08: {href: 'shMGalleryRequisite2', name: '{requisite2}'                          },
                09: {href: 'shMGalleryRequisite3', name: '{requisite3}'   , separ: '{manuals}'   },
                10: {href: 'shMGalleryPressKit'  , name: '{presskit}'     , separ: '{other}'     },
                11: {href: 'shMGalleryAvatar'    , name: '{avatar}'                              },
                12: {href: 'shMGalleryIcon'      , name: '{icon}'                                },
                13: {href: 'shMGalleryHumor'     , name: '{humor}'                               }
              }
            },
            10: 
            {
              href: 'shMAudio', 
              name: '{audio}', 
              audio: true,
              links: ['20115', '20216', '20315', '20415']
            },
            11:
            {
              href: 'shMVideo',
              path: 'shMVideo',
              name: '{video}',
              video: true,
              childs:
              {
                01: 
                {
                  href: 'shMVideoTrailer', 
                  name: '{trailer}',
                  links: ['40102', '4011102', '40113']
                },
                02: 
                {
                  href: 'shMVideoAbout', 
                  name: '{aboutmovie}',
                  links: ['40102', '4011101', '40113']
                },
                03: 
                {
                  href: 'shMVideoScenes', 
                  name: '{scenes}',
                  links: ['4011104']
                  },
                04: 
                {
                  href: 'shMVideoMovie', 
                  name: '{movie}',
                  links: ['40103', '4011103']
                }
              }
            },
            12:
            {
              href: 'shMFiles',
              path: 'shMFiles',
              name: '{files}',
              files: true,
              childs:
              {
                01: {href: 'shMFilesText'     , name: '{text}'       , links: ['40106']},
                02: {href: 'shMFilesNewspaper', name: '{newspaper}'  , links: ['40106']},
                03: {href: 'shMFilesScreen'   , name: '{screensaver}', links: ['40109']},
                04: {href: 'shMFilesSkin'     , name: '{ipodscin}'   , links: ['40109']},
                05: {href: 'shMFilesPsp'      , name: '{psppaper}'   , links: ['40109']}
              }
            },
            13: 
            {
              href: 'shMArticle', 
              name: '{article}', 
              article: true,
              links: ['40102', '4011101', '4011102']
            }
          }
        },
        02:  //Silent Hill: Revelation
        {
          path: 'shMR',
          nav : 'shMRNav',
          cnav: 'shMRNavClosed',
          name: '{revelation}',
          cont: 'shMRContent',
          childs:
          {
            01: 
            {
              href: 'shMRInfo', 
              name: '{info}',
              links: 
              [
                '203', '505', '5100713', '5100714', '5110111', '51103', 
                '60601', '60602', '6070102', '60702'
              ]
            },
            02: 
            {
              href: 'shMRPlot', 
              name: '{plot}', 
              separ: '{guide}', 
              links: ['4020509','4020703']
            },
            03: 
            {
              href: 'shMRPerson', 
              name: '{actor}',
              links: ['4020506'] 
            },
            04: {href: 'shMRAvtor', name: '{avtor}', separ: '{media}'},
            05:
            {
              href: 'shMRGallery',
              path: 'shMRGallery',
              name: '{gallery}',
              gallery: true,
              links: ['20314', '5110111', '51103', '6070102', '60702'],
              childs:
              {
                00: {href: ''                   , name: ''               , separ: '{conceptart}'},
                01: {href: 'shMRGalleryCollag'  , name: '{collag}'                              },
                02: {href: 'shMRGalleryLogo'    , name: '{logotip}'                             },
                03: {href: 'shMRGalleryPoster'  , name: '{poster}'                              },
                04: {href: 'shMRGalleryJpPoster', name: '{premier}'                             },
                05: {href: 'shMRGalleryCards'   , name: '{cards}'                               },
                06: {href: 'shMRGalleryPerson'  , name: '{person}'                              },
                07: {href: 'shMRGalleryMonster' , name: '{monster}'      , separ: '{filming}'   },
                08: {href: 'shMRGalleryPhoto'   , name: '{photoshooting}', separ: '{filmart}'   },
                09: {href: 'shMRGalleryScreen'  , name: '{shots}'        , separ: '{promo}'     },
                10: {href: 'shMRGalleryBooklet' , name: '{booklet_c}'                           },
                11: {href: 'shMRGalleryFrance'  , name: '{francecollect}', separ: '{other}'     },
                12: {href: 'shMRGalleryIcon'    , name: '{icon}'                                },
                13: {href: 'shMRGalleryHumor'   , name: '{humor}'                               }
              }
            },
            06:
            {
              href: 'shMRAudio',
              path: 'shMRAudio',
              name: '{audio}',
              audio: true,
              childs:
              {
                01: {href: 'shMRAudioOst' , name: '{ost}'  },
                02: {href: 'shMRAudioText', name: '{texts}'}
              }
            },
            07:
            {
              href: 'shMRVideo',
              path: 'shMRVideo',
              name: '{video}',
              video: true,
              childs:
              {
                01: {href: 'shMRVideoTrailer', name: '{trailer}'},
                02: {href: 'shMRVideoScenes' , name: '{scenes}' },
                03: {href: 'shMRVideoMovie'  , name: '{movie}'  }
              }
            },
            08: {href: 'shMRFiles'  , name: '{files}'  , files: true  },
            09: 
            {
              href: 'shMRArticle', 
              name: '{article}', 
              article: true,
              links: ['5100713', '5100714']
            }
          }
        }
      },
    },
    5: //Lost Memories
    {
      path: 'add',
      name: '{main_add}',
      mapName: '{main_add_map}',
      cont:
      {
        path: '',
        nav : 'addNavigationFull',
        cont: 'addContent'
      },
      childs:
      {
        01: // Lost Memories The Book
        {
          path: 'lm',
          nav : 'lmNav',
          cnav: 'lmNavClosed',
          name: '{lm}',
          mapName: '{lm_map}',
          anchorName: '{lm_anchor}',
          cont: 'lmContent',
          size: 'bignav',
          childs:
          {
            01: 
            {
              href: 'lmInfo', 
              name: '{info}', 
              separ: '{scans}',
              links: ['201', '202', '203', '502', '503', '603']
            },
            02:
            {
              href: 'lmScan',
              path: 'lmScan',
              name: '{japanese}',
              gallery: true,
              childs:
              {
                01: 
                {                 
                  href: 'lmScanVvod', 
                  name: '{intro}',
                  links: ['20105', '20205', '20305', '5010301', '5010401']
                },
                02: 
                {
                  href: 'lmScanSH', 
                  name: '{sh}',
                  links: ['20102', '20103', '20105', '20106', '20112', '5010302', '5010408']
                },
                03: 
                {
                  href: 'lmScanSH2', 
                  name: '{sh2}',
                  links: ['20202', '2020301', '2020302', '20205', '20206', '20212', '5010303', '5010415']
                },
                04:               
                {
                  href: 'lmScanSH3', 
                  name: '{sh3}',
                  links: ['20302', '20303', '20305', '20306', '5010205', '5010304', '5010422', '5010429']
                },
                05:                      
                {
                  href: 'lmScanSH3Make', 
                  name: '{sh3develop}',
                  links: ['20301', '5010204', '5010304', '5010422', '5010429']
                },
                06: 
                {                    
                  href: 'lmScanFugue', 
                  name: '{fuga}',
                  links: ['20105', '2011301', '20301', '5010305', '5010430']
                },
                07:          
                {
                  href: 'lmScanVdoh', 
                  name: '{inspiration}',
                  links: ['20301', '5010456']
                }
              }
            },
            03:
            {
              href: 'lmRus',
              path: 'lmRus',
              name: '{russian}',
              gallery: true,
              separ: '{guide}',
              childs:
              {
                01: 
                {
                  href: 'lmRusVvod', 
                  name: '{intro}',
                  links: ['20105', '20205', '20305', '5010201', '5010401']
                },
                02: 
                {
                  href: 'lmRusSH', 
                  name: '{sh}',
                  links: ['20102', '20103', '20105', '20106', '20112', '5010202', '5010408']
                },
                03: 
                {
                  href: 'lmRusSH2', 
                  name: '{sh2}',
                  links: ['20202', '2020301', '2020302', '20205', '20206', '20212', '5010203', '5010415']
                },
                04: 
                {
                  href: 'lmRusSH3', 
                  name: '{sh3}',
                  links: ['20302', '20303', '20305', '20306', '5010204', '5010205', '5010422', '5010429']
                },
                05: 
                {
                  href: 'lmRusFugue', 
                  name: '{fuga}',
                  links: ['20105', '2011301', '20301', '5010206', '5010456']
                }
              }
            },
            04:
            {
              href: 'lmGid',
              path: 'lmGid',
              name: '{lmgid}',
              tree: true,
              separ: '{media}',
              childs:
              {
                01: 
                {
                  href: 'lmgid_1', 
                  name: '{lmgid_1}', 
                  header: true,
                  links: ['20105', '20205', '20305', '5010201', '5010301']
                },
                02: 
                {
                  href: 'lmgid_1_1', 
                  name: '{lmgid_1_1}',
                  links: ['201', '202', '203', '5010201', '5010301']
                },
                03: 
                {
                  href: 'lmgid_1_2', 
                  name: '{lmgid_1_2}',
                  links: ['201', '202', '203', '5010201', '5010301']
                },
                04: 
                {
                  href: 'lmgid_1_3', 
                  name: '{lmgid_1_3}',
                  links: ['51101', '6030533']
                },
                05: 
                {
                  href: 'lmgid_1_4', 
                  name: '{lmgid_1_4}',
                  links: ['6030507']
                },
                06: 
                {
                  href: 'lmgid_1_5', 
                  name: '{lmgid_1_5}',
                  links: ['20105', '20305', '6030507', '6030602', '6030635']
                },
                07: 
                {
                  href: 'lmgid_1_6', 
                  name: '{lmgid_1_6}',
                  links: ['20105', '20205', '20305', '6030601', '6030613', '6030633']
                },
                08: 
                {
                  href: 'lmgid_2', 
                  name: '{lmgid_2}', 
                  header: true,
                  links: ['20102', '20103', '20105', '20106', '20112', '5010202', '5010302']
                },
                09: 
                {
                  href: 'lmgid_2_1', 
                  name: '{lmgid_2_1}',
                  links: ['20102', '20103']
                },
                10: 
                {
                  href: 'lmgid_2_2', 
                  name: '{lmgid_2_2}',
                  links: 
                  [             
                    '20103', '20110', '2011406', '2011602', '20503', '50803', 
                    '6030420', '6030434', '6030524', '6030602', '6030603', 
                    '6030604', '6030605', '6030606', '6030607', '6030608'
                  ]
                },
                11:             
                {
                  href: 'lmgid_2_3', 
                  name: '{lmgid_2_3}',
                  links: 
                  [
                    '20105', '2011404', '20305', '20505', '30103', '30104', 
                    '5010201', '5010406', '5010407', '5010435', '5010438', 
                    '5010442', '50206', '50213', '6010122', '6030420', 
                    '6030434', '6030601', '6030634', '6030635', '6070101'
                  ]
                },
                12:            
                {
                  href: 'lmgid_2_4', 
                  name: '{lmgid_2_4}',
                  links:
                  [
                    '20106', '5010447', '5010454', '50210', '50303', '50903', 
                    '6010121', '6030319', '6030320', '6030701', '6030704'
                  ]
                },
                13:            
                {
                  href: 'lmgid_2_5', 
                  name: '{lmgid_2_5}',
                  links:
                  [                  
                    '2011003', '2011005', '2011011', '2011013', '2011014', 
                    '2011015', '20112', '2011602', '30104', '5010202', 
                    '6010120', '6030464', '6030477', '6030525', '6030635', 
                    '6030717', '6030718'
                  ]
                },
                14:            
                {
                  href: 'lmgid_2_6', 
                  name: '{lmgid_2_6}',
                  links: ['510']
                },
                15: 
                {
                  href: 'lmgid_3', 
                  name: '{lmgid_3}', 
                  header: true,
                  links: 
                  [
                    '20202', '2020301', '2020302', '20205', '20206', '20212', 
                    '5010203', '5010303'
                  ]
                },
                16: 
                {
                  href: 'lmgid_3_1', 
                  name: '{lmgid_3_1}',
                  links:       
                  [
                    '20202', '2020301', '2020302', '20205', '20206', '20212', 
                    '5010203', '5010303'
                  ]
                },
                17:        
                {
                  href: 'lmgid_3_2', 
                  name: '{lmgid_3_2}',
                  links: 
                  [
                    '20203', '20205', '20210', '2021506', '2021702', '5010203', 
                    '5010303', '5010418', '50204', '50207', '50208', '50804', 
                    '6030529', '6030614', '6030615', '6030616', '6030617', 
                    '6030618', '6030620', '6030621', '6030622', '60603', '60604'
                  ]
                },
                18:
                {
                  href: 'lmgid_3_3', 
                  name: '{lmgid_3_3}',
                  links: 
                  [
                    '20203', '20205', '20210', '2021506', '2021702', '5010203', 
                    '5010303', '5010418', '50204', '50207', '50208', '50804', 
                    '6030529', '6030614', '6030615', '6030616', '6030617', 
                    '6030618', '6030620', '6030621', '6030622', '60603', '60604'
                  ]
                },
                19:             
                {
                  href: 'lmgid_3_4', 
                  name: '{lmgid_3_4}',
                  links:
                  [ 
                    '20206', '5010203', '5010303', '5010447', '5010452', '50211', 
                    '50216', '50303', '50307', '50804', '50905', '5110201', 
                    '5110202', '5110203', '5110204', '5110208', '5110209', 
                    '5110210', '5110214', '5110215', '6010218', '6030319', 
                    '6030422', '6030720', '60404'
                  ]
                },
                20:            
                {
                  href: 'lmgid_3_5', 
                  name: '{lmgid_3_5}',
                  links:
                  [                                                   
                    '2021002', '2021004', '2021005', '2021009', '2021013', 
                    '2021014', '20212', '2021301', '5010203', '5010437', 
                    '6010217', '6030465', '6030466', '6030467', '6030614', 
                    '6030630', '6030631', '6030675', '6030903'
                  ]
                },
                21: 
                {
                  href: 'lmgid_3_6', 
                  name: '{lmgid_3_6}',
                  links: ['510']
                },
                22: 
                {
                  href: 'lmgid_4', 
                  name: '{lmgid_4}', 
                  header: true,
                  links: 
                  [
                    '20302', '20303', '20305', '20306', '5010204', '5010205', 
                    '5010304', '5010430'
                  ]
                },
                23: 
                {               
                  href: 'lmgid_4_1', 
                  name: '{lmgid_4_1}',   
                  links:  
                  [
                    '20302', '20310', '2031601', '2031603', '20318', 
                    '5010204', '5010304'
                  ]
                },
                24:                      
                {
                  href: 'lmgid_4_2', 
                  name: '{lmgid_4_2}',
                  links: 
                  [
                    '20103', '20303', '20310', '2031406', '2031602', '20503', 
                    '5010204', '5010304'
                  ]
                },
                25:              
                {
                  href: 'lmgid_4_3', 
                  name: '{lmgid_4_3}',
                  links: 
                  [
                    '20105', '20305', '2031403', '20505', '30103', '30104', 
                    '5010204', '5010304', '5010406', '5010411', '5010432', 
                    '5010434', '5010435', '5010438', '5010439', '5010442', 
                    '5010444', '5010449', '5010450', '50215', '5110211', '5110212', 
                    '6010317', '6010318', '6030420', '6030433', '6030435', 
                    '6030633', '6030602', '6030603', '6040304', '60602', '6070102'
                  ]
                },
                26:                                  
                {
                  href: 'lmgid_4_4', 
                  name: '{lmgid_4_4}',
                  links: 
                  [
                    '20306', '20310', '2031302', '2031404', '5010204', '5010304', 
                    '5010433', '5010447', '5010454', '50212', '5110206', 
                    '5110213', '5110216', '5110217', '6030319', '6030320', 
                    '6030411', '6030701', '6030731', '60404'
                  ]
                },
                27: 
                {
                  href: 'lmgid_4_5', 
                  name: '{lmgid_4_5}',
                  links: ['20310', '20312', '6010316', '6030646', '6030647']
                },
                28: 
                {
                  href: 'lmgid_4_6', 
                  name: '{lmgid_4_6}',
                  links: ['510']
                },
                29: 
                {
                  href: 'lmgid_4_7', 
                  name: '{lmgid_4_7}',
                  links: ['20301', '5010204', '5010304', '5010422']
                },
                30: 
                {
                  href: 'lmgid_5', 
                  name: '{lmgid_5}', 
                  header: true,
                  links: 
                  [
                    '20105', '20106', '2011301', '20205', '20206', '2021301', 
                    '20305', '20306', '2031301', '5010206', '5010305'
                  ]
                },
                31: 
                {
                  href: 'lmgid_5_01', 
                  name: '{lmgid_5_01}',
                  links: 
                  [
                    '20105', '20106', '2011301', '20205', '20206', '2021301', 
                    '20305', '20306', '2031301', '5010206', '5010305'
                  ]
                },
                32: 
                {
                  href: 'lmgid_5_02', 
                  name: '{lmgid_5_02}',
                  links: 
                  [
                    '20105', '20305', '2031403', '20505', '30103', '30104', 
                    '5010204', '5010304', '5010406', '5010411', '5010425', 
                    '5010435', '5010438', '5010439', '5010442', '5010444', 
                    '5010449', '5010450', '50215', '5110211', '5110212', 
                    '6010317', '6010318', '6030420', '6030602', '6030635', 
                    '6040304', '60602', '6070102'
                  ]
                }, 
                33: 
                {
                  href: 'lmgid_5_03', 
                  name: '{lmgid_5_03}',
                  links: 
                  [
                    '20206', '2021504', '20306', '2031404', '5010204', '5010304', 
                    '5010426', '5010447', '5010454', '50212', '5110206', 
                    '6030723', '6030732'
                  ]
                },
                34: 
                {
                  href: 'lmgid_5_04', 
                  name: '{lmgid_5_04}',
                  links: 
                  [                                    
                    '20305', '2031403', '5010204', '5010304', '5010425', 
                    '50215', '6010317', '6010318', '6030433', '6030435', 
                    '6030637'
                  ]
                },
                35: 
                {
                  href: 'lmgid_5_05', 
                  name: '{lmgid_5_05}',
                  links:   
                  [                                                     
                    '20105', '2011404', '20305', '20505', '30103', '30104', 
                    '5010201', '5010202', '5010206', '5010301', '5010302', 
                    '5010305', '5010406', '5010407', '5010411', '5010438', 
                    '5010442', '50206', '50213', '6010122', '6030420', 
                    '6030434', '6030601', '6030634', '6030635'
                  ]
                },
                36: 
                {
                  href: 'lmgid_5_06', 
                  name: '{lmgid_5_06}',
                  links: ['6030311', '6030326']
                },
                37: 
                {
                  href: 'lmgid_5_07', 
                  name: '{lmgid_5_07}',
                  links:
                  [
                    '20108', '20112', '2011301', '20208', '20212', '2021301', 
                    '5010420', '51103', '6030445', '6030456', '6030462', 
                    '6030479'
                  ]
                },
                38: 
                {
                  href: 'lmgid_5_08', 
                  name: '{lmgid_5_08}',
                  links: 
                  [
                    '20105', '20505', '20305', '5010411', '5010425', '5010432', 
                    '5010435', '6030602', '6030603', '6030604', '6030605', 
                    '6030606', '6030614', '6030618', '6030619', '6030620', 
                    '6030634', '6030635', '6030637', '6030639'
                  ]
                },
                //TO BE CONTINUED...
                39: 
                {
                  href: 'lmgid_5_09', 
                  name: '{lmgid_5_09}'
                },
                40: 
                {
                  href: 'lmgid_5_10', 
                  name: '{lmgid_5_10}'
                },
                41: 
                {
                  href: 'lmgid_5_11', 
                  name: '{lmgid_5_11}'
                },
                42: 
                {
                  href: 'lmgid_5_12', 
                  name: '{lmgid_5_12}'
                },
                43: 
                {
                  href: 'lmgid_5_13', 
                  name: '{lmgid_5_13}'
                },
                44: 
                {
                  href: 'lmgid_5_14', 
                  name: '{lmgid_5_14}'
                },
                45: 
                {
                  href: 'lmgid_5_15', 
                  name: '{lmgid_5_15}'
                },
                46: 
                {
                  href: 'lmgid_5_16', 
                  name: '{lmgid_5_16}'
                },
                47: 
                {
                  href: 'lmgid_5_17', 
                  name: '{lmgid_5_17}'
                },
                48: 
                {
                  href: 'lmgid_5_18', 
                  name: '{lmgid_5_18}'
                },
                49: 
                {
                  href: 'lmgid_5_19', 
                  name: '{lmgid_5_19}'
                },
                50: 
                {
                  href: 'lmgid_5_20', 
                  name: '{lmgid_5_20}'
                },
                51: 
                {
                  href: 'lmgid_5_21', 
                  name: '{lmgid_5_21}'
                },
                52: 
                {
                  href: 'lmgid_5_22', 
                  name: '{lmgid_5_22}'
                },
                53: 
                {
                  href: 'lmgid_5_23', 
                  name: '{lmgid_5_23}'
                },
                54: 
                {
                  href: 'lmgid_5_24', 
                  name: '{lmgid_5_24}'
                },
                55: 
                {
                  href: 'lmgid_5_25', 
                  name: '{lmgid_5_25}'
                },
                56: 
                {
                  href: 'lmgid_6', 
                  name: '{lmgid_6}', 
                  header: true,
                  links: ['20301', '5010207']
                },
                57: 
                {
                  href: 'lmgid_6_1', 
                  name: '{lmgid_6_1}'
                },
                58: 
                {
                  href: 'lmgid_6_2', 
                  name: '{lmgid_6_2}'
                },
                59: 
                {
                  href: 'lmgid_6_3', 
                  name: '{lmgid_6_3}'
                },
                60: 
                {
                  href: 'lmgid_6_4', 
                  name: '{lmgid_6_4}'
                }
              }
            },
            05:
            {
              href: 'lmGallery',
              path: 'lmGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'lmGalleryLogo', name: '{logotip}'}
              }
            },
          }
        },
        02: // Lost Memories DVD
        {
          path: 'lmdvd',
          nav : 'lmdvdNav',
          cnav: 'lmdvdNavClosed',
          name: '{lmdvd}',
          mapName: '{lmdvd_map}',
          anchorName: '{lmdvd_anchor}',
          cont: 'lmdvdContent',
          size: 'bignav',
          childs:
          {
            01: {href: 'lmdvdInfo'    , name: '{info}'         , separ: '{gallery}'             },
            02: {href: 'lmdvdMenu'    , name: '{menu}'         , gallery: true                  },
            03: {href: 'lmdvdSh1Sound', name: '{sh1sound}'     , gallery: true                  },
            04: {href: 'lmdvdSh2Sound', name: '{sh2sound}'     , gallery: true                  },
            05: {href: 'lmdvdSh3Sound', name: '{sh3sound}'     , gallery: true                  },
            06: {href: 'lmdvdSh1Pic'  , name: '{sh1pictures}'  , gallery: true                  },
            07: {href: 'lmdvdSh2Pic'  , name: '{sh2pictures}'  , gallery: true                  },
            08: {href: 'lmdvdSh2BwPic', name: '{sh2bwpictures}', gallery: true                  },
            09: {href: 'lmdvdSh3Pic'  , name: '{sh3pictures}'  , gallery: true                  },
            10: {href: 'lmdvdSh1Harm' , name: '{sh1creatures}' , gallery: true                  },
            11: {href: 'lmdvdSh2Harm' , name: '{sh2creatures}' , gallery: true                  },
            12: {href: 'lmdvdSh3Harm' , name: '{sh3creatures}' , gallery: true                  },
            13: {href: 'lmdvdSh1Prod' , name: '{sh1product}'   , gallery: true                  },
            14: {href: 'lmdvdSh2Prod' , name: '{sh2product}'   , gallery: true                  },
            15: {href: 'lmdvdSh3Prod' , name: '{sh3product}'   , gallery: true                  },
            16: {href: 'lmdvdUsagi'   , name: '{usagiscreen}'  , gallery: true, separ: '{media}'},
            17: {href: 'lmdvdAudio'   , name: '{audio}'        , audio: true                    },
            18: {href: 'lmdvdVideo'   , name: '{video}'        , video: true                    }
          }
        },
        03: // Art Of Silent Hill
        {
          path: 'art',
          nav : 'artNav',
          cnav: 'artNavClosed',
          name: '{art}',
          anchorName: '{art_anchor}',
          cont: 'artContent',
          size: 'middlenav',
          childs:
          {
            01: {href: 'artInfo'               , name: '{info}'         , separ: '{gallery}'             },
            02: {href: 'artMenu'               , name: '{menu}'         , gallery: true                  },
            03: {href: 'artHarmPic'            , name: '{picmonster}'   , gallery: true                  },
            04: {href: 'artCollectionMarketing', name: '{colmarket}'    , gallery: true                  },
            05: {href: 'artCollectionPic'      , name: '{colpicture}'   , gallery: true                  },
            06: {href: 'artCaramel'            , name: '{caramelscreen}', gallery: true                  },
            07: {href: 'artKinoko'             , name: '{kinokoscreen}' , gallery: true                  },
            08: {href: 'artFukuro'             , name: '{fukuroscreen}' , gallery: true, separ: '{media}'},
            09: {href: 'artAudio'              , name: '{audio}'        , audio: true                    },
            10: {href: 'artVideo'              , name: '{video}'        , video: true                    }
          }
        },
        04:  // Silent Hill Experience
        {
          path: 'exp',
          nav : 'expNav',
          cnav: 'expNavClosed',
          name: '{experience}',
          mapName: '{experience_map}',
          anchorName: '{experience_anchor}',
          cont: 'expContent',
          size: 'middlenav',
          childs:
          {
            01: {href: 'expInfo'     , name: '{info}'                     },
            02: {href: 'expVersion'  , name: '{version}', separ: '{media}'},
            03:
            {
              href: 'expGallery',
              path: 'expGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'expGalleryPaper'  , name: '{paper}'     },
                02: {href: 'expGalleryConcept', name: '{conceptart}'},
                03: {href: 'expGalleryScreen' , name: '{screen}'    }
              }
            },
            04: {href: 'expAudio', name: '{audio}', audio: true},
            05: {href: 'expVideo', name: '{video}', video: true},
            06: {href: 'expInterview', name: '{article}', article: true}
          }
        },
        05: //Silent Hill HD Collection
        {
          path: 'hd',
          nav : 'hdNav',
          cnav: 'hdNavClosed',
          name: '{hd}',
          mapName: '{hd_map}',
          anchorName: '{hd_anchor}',
          cont: 'hdContent',
          size: 'middlenav',
          childs:
          {
            01: {href: 'hdInfo'    , name: '{info}'             },
            02: {href: 'hdVersion' , name: '{version}'          },
            03: {href: 'hdDiffer'  , name: '{differs}', separ: '{guide}'},
            04: {href: 'hdProgress', name: '{trophy}' , separ: '{media}'},
            05:
            {
              href: 'hdGallery',
              path: 'hdGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'hdGalleryPaper' , name: '{paper}'  },
                02: {href: 'hdGalleryLogo'  , name: '{logotip}'},
                03: {href: 'hdGalleryScreen', name: '{screen}' }
              }
            },
            06: {href: 'hdVideo'  , name: '{video}'  , video: true  },
            07: {href: 'hdArticle', name: '{article}', article: true}
          }
        },
        06: // Box-sets
        {
          path: 'box',
          nav : 'boxNav',
          cnav: 'boxNavClosed',
          name: '{box}',
          cont: 'boxContent',
          childs:
          {
            01: {href: 'boxCollection', name: '{shcollection}'},
            02: {href: 'boxComplete'  , name: '{shcomplete}'  },
            03: {href: 'boxSound'     , name: '{shsounds}'    }
          }
        },
        07: // Comics
        {
          path: 'comic',
          nav : 'comicNav',
          cnav: 'comicNavClosed',
          name: '{comics}',
          cont: 'comicContent',
          childs:
          {
            01: {href: 'comicInfo', name: '{info}', separ: '{comics}', gallery: true},
            02:
            {
              href: 'comicSH',
              path: 'comicSH',
              name: '{sh}',
              childs:
              {
                01: {href: 'comicSHMain', name: '{info}'   , separ: ' '   },
                02: {href: 'comicSH'    , name: '{samples}', gallery: true}
              }
            },
            03:
            {
              href: 'comicDI',
              path: 'comicDI',
              name: '{comicdi}',
              childs:
              {
                01: {href: 'comicDIMain', name: '{info}'       , separ: ' '             },
                02: {href: 'comicDI1'   , name: '{comicdi1}'   , gallery: true          },
                03: {href: 'comicDI1Rus', name: '{russianlang}', gallery: true, right: 1},
                04: {href: 'comicDI2'   , name: '{comicdi2}'   , gallery: true          },
                05: {href: 'comicDI2Rus', name: '{russianlang}', gallery: true, right: 1},
                06: {href: 'comicDI3'   , name: '{comicdi3}'   , gallery: true          },
                07: {href: 'comicDI4'   , name: '{comicdi4}'   , gallery: true          },
                08: {href: 'comicDI5'   , name: '{comicdi5}'   , gallery: true          }
              }
            },
            04:
            {
              href: 'comicAD',
              path: 'comicAD',
              name: '{comicad}',
              childs:
              {
                01: {href: 'comicADMain', name: '{info}'       , separ: ' '             },
                02: {href: 'comicAD'    , name: '{comicad0}'   , gallery: true          },
                03: {href: 'comicADRus' , name: '{russianlang}', gallery: true, right: 1}
              }
            },
            05:
            {
              href: 'comicPB',
              path: 'comicPB',
              name: '{comicpb}',
              childs:
              {
                01: {href: 'comicPBMain', name: '{info}'       , separ: ' '             },
                02: {href: 'comicPB'    , name: '{comicpb0}'   , gallery: true          },
                03: {href: 'comicPBRus' , name: '{russianlang}', gallery: true, right: 1}
              }
            },
            06:
            {
              href: 'comicGM',
              path: 'comicGM',
              name: '{comicgm}',
              childs:
              {
                01: {href: 'comicGMMain', name: '{info}'       , separ: ' '             },
                02: {href: 'comicGM'    , name: '{comicgm0}'   , gallery: true          },
                03: {href: 'comicGMRus' , name: '{russianlang}', gallery: true, right: 1}
              }
            },
            07:
            {
              href: 'comicDA',
              path: 'comicDA',
              name: '{comicda}',
              childs:
              {
                01: {href: 'comicDAMain'   , name: '{info}'       , separ: ' '               },
                02: {href: 'comicDA1'      , name: '{comicda1}'   , gallery: true            },
                03: {href: 'comicDA1Rus'   , name: '{russianlang}', gallery: true, right: 1  },
                04: {href: 'comicDA2'      , name: '{comicda2}'   , gallery: true            },
                05: {href: 'comicDA2Rus'   , name: '{russianlang}', gallery: true, right: 1  },
                06: {href: 'comicDA3'      , name: '{comicda3}'   , gallery: true            },
                07: {href: 'comicDA4'      , name: '{comicda4}'   , gallery: true            },
                08: {href: 'comicDA5'      , name: '{comicda5}'   , gallery: true, separ: ' '},
                09: {href: 'comicDAGallery', name: '{gallery}'    , gallery: true            }
              }
            },
            08:
            {
              href: 'comicH',
              path: 'comicH',
              name: '{comich}',
              childs:
              {
                01: {href: 'comicHMain', name: '{info}'   , separ: ' '   },
                02: {href: 'comicH'    , name: '{comich0}', gallery: true}
              }
            },
            09:
            {
              href: 'comicCC',
              path: 'comicCC',
              name: '{comiccc}',
              childs:
              {
                01: {href: 'comicCCMain', name: '{info}'       , separ: ' '             },
                02: {href: 'comicCC'    , name: '{samples} '   , gallery: true          },
                03: {href: 'comicCCEng' , name: '{englishlang}', gallery: true, right: 1}
              }
            },
            10:
            {
              href: 'comicDD',
              path: 'comicDD',
              name: '{comicdd}',
              childs:
              {
                01: {href: 'comicDDMain', name: '{info}'   , separ: ' '   },
                02: {href: 'comicDD'    , name: '{samples}', gallery: true}
              }
            },
            11:
            {
              href: 'comicSR',
              path: 'comicSR',
              name: '{comicsr}',
              childs:
              {
                01: {href: 'comicSRMain'   , name: '{info}'    , separ: ' '               },
                02: {href: 'comicSR1'      , name: '{comicsr1}', gallery: true            },
                03: {href: 'comicSR2'      , name: '{comicsr2}', gallery: true            },
                04: {href: 'comicSR3'      , name: '{comicsr3}', gallery: true            },
                05: {href: 'comicSR4'      , name: '{comicsr4}', gallery: true, separ: ' '},
                06: {href: 'comicSRGallery', name: '{gallery}' , gallery: true            },
              }
            },
            12:
            {
              href: 'comicPL',
              path: 'comicPL',
              name: '{comicpl}',
              childs:
              {
                01: {href: 'comicPLMain'   , name: '{info}'       , separ: ' '                         },
                02: {href: 'comicPL1'      , name: '{comicpl1}'   , gallery: true                      },
                03: {href: 'comicPL1Rus'   , name: '{russianlang}', gallery: true, right: 1            },
                04: {href: 'comicPL2'      , name: '{comicpl2}'   , gallery: true                      },
                05: {href: 'comicPL2Rus'   , name: '{russianlang}', gallery: true, right: 1            },
                06: {href: 'comicPL3'      , name: '{comicpl3}'   , gallery: true                      },
                07: {href: 'comicPL3Rus'   , name: '{russianlang}', gallery: true, right: 1            },
                08: {href: 'comicPL4'      , name: '{comicpl4}'   , gallery: true                      },
                09: {href: 'comicPL4Rus'   , name: '{russianlang}', gallery: true, right: 1, separ: ' '},
                10: {href: 'comicPLGallery', name: '{gallery}'    , gallery: true                      }
              }
            },
            13:
            {
              href: 'comicAS',
              path: 'comicAS',
              name: '{comicas}',
              mapName: '{comicas_map}',
              separ: '{media}',
              childs:
              {
                01: {href: 'comicASMain'   , name: '{info}'                   , separ: ' '},
                02: {href: 'comicAS1Rus'   , name: '{comicas1}', gallery: true, separ: ' '},
                03: {href: 'comicASGallery', name: '{gallery}' , gallery: true            }
              }
            },
            14: {href: 'comicArticle', name: '{article}', article: true}
          }
        },
        08: //Books
        {
          path: 'book',
          nav : 'bookNav',
          cnav: 'bookNavClosed',
          name: '{books}',
          cont: 'bookContent',
          childs:
          {
            01: {href: 'bookDB'  , name: '{drawblock}'   },
            02: {href: 'bookSH'  , name: '{booksh}'      },
            03: {href: 'bookSHN' , name: '{bookshnovel}' },
            04: {href: 'bookSH2N', name: '{booksh2novel}'},
            05: {href: 'bookSH3N', name: '{booksh3novel}'}
          }
        },
        09: //Guides
        {
          path: 'guide',
          nav : 'guideNav',
          cnav: 'guideNavClosed',
          name: '{guides}',
          cont: 'guideContent',
          childs:
          {
            01: {href: 'guideList', name: '{list}'  , separ: ' '},
            02:
            {
              href: 'guideTus',
              name: '{shtus}',
              mapName: '{shtus_map}',
              shortName: '{shtus}',
              separ: ' ',
              gallery: true},
            03:
            {
              href: 'guidePNB',
              name: '{shpnb}',
              shortName: '{shpnb_short}',
              separ: ' ',
              gallery: true
            },
            04:
            {
              href: 'guidePNO',
              name: '{shpno}',
              shortName: '{shpno_short}',
              separ: ' ',
              gallery: true},
            05:
            {
              href: 'guideSH2OSG',
              name: '{sh2osg}',
              shortName: '{sh2osg_short}',
              gallery: true
            }
          }
        },
        10: // Creators
        {
          path: 'creators',
          nav : 'creatorsNav',
          cnav: 'creatorsNavClosed',
          name: '{creators}',
          cont: 'creatorsContent',
          childs:
          {
            01: {href: 'creatorsTeam'   , name: '{team}'   , separ: ' '      },
            02: {href: 'creatorsAkira'  , name: '{akira}'                    },
            03: {href: 'creatorsRomersa', name: '{romersa}'                  },
            04: {href: 'creatorsMcglynn', name: '{mcglynn}', separ: '{media}'},
            05:
            {
              href: 'creatorsGallery',
              path: 'creatorsGallery',
              name: '{gallery}',
              gallery: true,
              childs:
              {
                01: {href: 'creatorsGalleryMasahiro', name: '{masahiro}'}
              }
            },
            06: {href: 'creatorsVideo'  , name: '{video}'},
            07:
            {
              href: 'creatorsArticle',
              path: 'creatorsArticle',
              name: '{article}',
              article: true,
              childs:
              {
                01: {href: 'creatorsArticleJournal'      , name: '{journal}'    , header: true},
                02: {href: 'creatorsArticleInternet'     , name: '{inetarticle}', header: true},
                03: {href: 'creatorsArticleInterview'    , name: '{interview}'  , header: true},
                04: {href: 'creatorsArticleInterview2002', name: '2002'                       },
                05: {href: 'creatorsArticleInterview2003', name: '2003'                       },
                06: {href: 'creatorsArticleInterview2004', name: '2004'                       },
                07: {href: 'creatorsArticleInterview2005', name: '2005'                       },
                08: {href: 'creatorsArticleInterview2006', name: '2006'                       },
                09: {href: 'creatorsArticleInterview2007', name: '2007'                       },
                10: {href: 'creatorsArticleInterview2008', name: '2008'                       },
                11: {href: 'creatorsArticleInterview2009', name: '2009'                       },
                12: {href: 'creatorsArticleInterview2010', name: '2010'                       },
                13: {href: 'creatorsArticleInterview2011', name: '2011'                       },
                14: {href: 'creatorsArticleInterview2012', name: '2012'                       },
                15: {href: 'creatorsArticleInterview2014', name: '2014'                       }
              }
            }
          }
        },
        11: // Gallery
        {
          path: 'gallery',
          nav : 'galleryNav',
          cnav: 'galleryNavClosed',
          name: '{gallery}',
          cont: 'galleryContent',
          gallery: true,
          childs:
          {
            01:
            {
              href: 'galleryMaps',
              path: 'galleryMaps',
              name: '{maps}',
              childs:
              {
                01: {href: 'galleryMapsTown'     , name: '{townmap}'},
                02:
                {
                  href: 'galleryMapsTownPrint',
                  name: '[{printversion}]',
                  right: true,
                  files: true,
                  separ: '{gamemaps}'
                },
                03: {href: 'galleryMapsSH1', name: '{sh}'                              },
                04: {href: 'galleryMapsSH2', name: '{sh2}'                             },
                05: {href: 'galleryMapsSH3', name: '{sh3}'                             },
                06: {href: 'galleryMapsSH4', name: '{sh4_map}'                         },
                07: {href: 'galleryMapsSH0', name: '{sh0_anchor}'                      },
                08: {href: 'galleryMapsSH5', name: '{sh5_anchor}'                      },
                09: {href: 'galleryMapsSH7', name: '{sh7_anchor}'                      },
                10: {href: 'galleryMapsSH8', name: '{sh8_anchor}', separ: '{moviemaps}'},
                11: {href: 'galleryMapsSHR', name: '{revelation}'                      }
              }
            },
            02: 
            {
              href: 'gallerySculpture', 
              path: 'gallerySculpture',
              name: '{sculptures}',
              childs:
              {
                01: {href: 'gallerySculpture01', name: '{sculpture01}'},
                02: {href: 'gallerySculpture02', name: '{sculpture02}'},
                03: {href: 'gallerySculpture03', name: '{sculpture03}'},
                04: {href: 'gallerySculpture04', name: '{sculpture04}'},
                05: {href: 'gallerySculpture05', name: '{sculpture05}'},
                06: {href: 'gallerySculpture06', name: '{sculpture06}'},
                07: {href: 'gallerySculpture07', name: '{sculpture07}'},
                08: {href: 'gallerySculpture08', name: '{sculpture08}'},
                09: {href: 'gallerySculpture09', name: '{sculpture09}'},
                10: {href: 'gallerySculpture10', name: '{sculpture10}'},
                11: {href: 'gallerySculpture11', name: '{sculpture11}'},
                12: {href: 'gallerySculpture12', name: '{sculpture12}'},
                13: {href: 'gallerySculpture13', name: '{sculpture13}'},
                14: {href: 'gallerySculpture14', name: '{sculpture14}'},
                15: {href: 'gallerySculpture15', name: '{sculpture15}'},
                16: {href: 'gallerySculpture16', name: '{sculpture16}'},
                17: {href: 'gallerySculpture17', name: '{sculpture17}'},
                18: {href: 'gallerySculpture18', name: '{sculpture18}'}
              }
            },
            03:
            {
              href: 'galleryHalo',
              path: 'galleryHalo',
              name: '{halo}',
              childs:
              {
                01: {href: 'galleryHaloHalo', name: '{halo}'}
              }
            }
          } 
        } 
      }
    },
    6: // Found Dreams
    {
      path: 'anal',
      name: '{main_anal}',
      mapName: '{main_anal_map}',
      cont:
      {
        path: '',
        nav : 'analNavigationFull',
        cont: 'analContent'
      },
      childs:
      {
        01:
        {
          path: 'og',
          nav : 'ogNav',
          cnav: 'ogNavClosed',
          name: '{fanog}',
          mapName: '{fanog_map}',
          anchorName: '{fanog_anchor}',
          shortName: '{fanog_short}',
          cont: 'ogContent',
          size: 'bignav',
          separ: '{fanguides}',
          childs:
          {
            01:
            {
              href: 'ogSH1',
              path: 'ogSH1',
              name: '{ogsh1}',
              shortName: '{sh1_short}',
              childs:
              {
                01: {href: 'ogSH1_00', name: '{ogsh100}'},
                02: {href: 'ogSH1_01', name: '{ogsh101}'},
                03: {href: 'ogSH1_02', name: '{ogsh102}'},
                04: {href: 'ogSH1_03', name: '{ogsh103}'},
                05: {href: 'ogSH1_04', name: '{ogsh104}'},
                06: {href: 'ogSH1_05', name: '{ogsh105}'},
                07: {href: 'ogSH1_06', name: '{ogsh106}'},
                08: {href: 'ogSH1_07', name: '{ogsh107}'},
                09: {href: 'ogSH1_08', name: '{ogsh108}'},
                10: {href: 'ogSH1_09', name: '{ogsh109}'},
                11: {href: 'ogSH1_10', name: '{ogsh110}'},
                12: {href: 'ogSH1_11', name: '{ogsh111}'},
                13: {href: 'ogSH1_12', name: '{ogsh112}'},
                14: {href: 'ogSH1_13', name: '{ogsh113}'},
                15: {href: 'ogSH1_14', name: '{ogsh114}'},
                16: {href: 'ogSH1_15', name: '{ogsh115}'},
                17: {href: 'ogSH1_16', name: '{ogsh116}'},
                18: {href: 'ogSH1_17', name: '{ogsh117}'},
                19: {href: 'ogSH1_18', name: '{ogsh118}'},
                20: {href: 'ogSH1_19', name: '{ogsh119}'},
                21: {href: 'ogSH1_20', name: '{ogsh120}'},
                22: {href: 'ogSH1_21', name: '{ogsh121}'},
                23: {href: 'ogSH1_22', name: '{ogsh122}'}
              }
            },
            02:
            {
              href: 'ogSH2',
              path: 'ogSH2',
              name: '{ogsh2}',
              shortName: '{sh2_short}',
              childs:
              {
                01: {href: 'ogSH2_00', name: '{ogsh200}'},
                02: {href: 'ogSH2_01', name: '{ogsh201}'},
                03: {href: 'ogSH2_02', name: '{ogsh202}'},
                04: {href: 'ogSH2_03', name: '{ogsh203}'},
                05: {href: 'ogSH2_04', name: '{ogsh204}'},
                06: {href: 'ogSH2_05', name: '{ogsh205}'},
                07: {href: 'ogSH2_06', name: '{ogsh206}'},
                08: {href: 'ogSH2_07', name: '{ogsh207}'},
                09: {href: 'ogSH2_08', name: '{ogsh208}'},
                10: {href: 'ogSH2_09', name: '{ogsh209}'},
                11: {href: 'ogSH2_10', name: '{ogsh210}'},
                12: {href: 'ogSH2_11', name: '{ogsh211}'},
                13: {href: 'ogSH2_12', name: '{ogsh212}'},
                14: {href: 'ogSH2_13', name: '{ogsh213}'},
                15: {href: 'ogSH2_14', name: '{ogsh214}'},
                16: {href: 'ogSH2_15', name: '{ogsh215}'},
                17: {href: 'ogSH2_16', name: '{ogsh216}'},
                18: {href: 'ogSH2_17', name: '{ogsh217}'},
                19: {href: 'ogSH2_18', name: '{ogsh218}'},
                20: {href: 'ogSH2_19', name: '{ogsh219}'},
                21: {href: 'ogSH2_20', name: '{ogsh220}'},
              }
            },
            03:
            {
              href: 'ogSH3',
              path: 'ogSH3',
              name: '{ogsh3}',
              shortName: '{sh3_short}',
              def: 'ogSH3Content',
              childs:
              {
                01: {href: 'ogSH3_00', name: '{ogsh300}'},
                02: {href: 'ogSH3_01', name: '{ogsh301}'},
                03: {href: 'ogSH3_02', name: '{ogsh302}'},
                04: {href: 'ogSH3_03', name: '{ogsh303}'},
                05: {href: 'ogSH3_04', name: '{ogsh304}'},
                06: {href: 'ogSH3_05', name: '{ogsh305}'},
                07: {href: 'ogSH3_06', name: '{ogsh306}'},
                08: {href: 'ogSH3_07', name: '{ogsh307}'},
                09: {href: 'ogSH3_08', name: '{ogsh308}'},
                10: {href: 'ogSH3_09', name: '{ogsh309}'},
                11: {href: 'ogSH3_10', name: '{ogsh310}'},
                12: {href: 'ogSH3_11', name: '{ogsh311}'},
                13: {href: 'ogSH3_12', name: '{ogsh312}'},
                14: {href: 'ogSH3_13', name: '{ogsh313}'},
                15: {href: 'ogSH3_14', name: '{ogsh314}'},
                16: {href: 'ogSH3_15', name: '{ogsh315}'},
                17: {href: 'ogSH3_16', name: '{ogsh316}'},
                18: {href: 'ogSH3_17', name: '{ogsh317}'},
                19: {href: 'ogSH3_18', name: '{ogsh318}'},
                20: {href: 'ogSH3_19', name: '{ogsh319}'},
              }
            },
            04:
            {
              href: 'ogSH0',
              path: 'ogSH0',
              name: '{ogsh0}',
              shortName: '{sh0_short}',
              childs:
              {
                01: {href: 'ogSH0_01', name: '{ogsh001}'},
                02: {href: 'ogSH0_02', name: '{ogsh002}'},
                03: {href: 'ogSH0_03', name: '{ogsh003}'},
                04: {href: 'ogSH0_04', name: '{ogsh004}'},
                05: {href: 'ogSH0_05', name: '{ogsh005}'},
                06: {href: 'ogSH0_06', name: '{ogsh006}'},
                07: {href: 'ogSH0_07', name: '{ogsh007}'},
                08: {href: 'ogSH0_08', name: '{ogsh008}'},
                09: {href: 'ogSH0_09', name: '{ogsh009}'},
                10: {href: 'ogSH0_10', name: '{ogsh010}'}
              }
            },
            05:
            {
              href: 'ogSH8',
              path: 'ogSH8',
              name: '{ogsh8}',
              shortName: '{sh8_short}',
              separ: '{media}',
              childs:
              {
                01: {href: 'ogSH8_01', name: '{ogsh801}'},
                02: {href: 'ogSH8_02', name: '{ogsh802}'},
                03: {href: 'ogSH8_03', name: '{ogsh803}'},
                04: {href: 'ogSH8_04', name: '{ogsh804}'},
                05: {href: 'ogSH8_05', name: '{ogsh805}'},
                06: {href: 'ogSH8_06', name: '{ogsh806}'},
                07: {href: 'ogSH8_07', name: '{ogsh807}'},
                08: {href: 'ogSH8_08', name: '{ogsh808}'},
                09: {href: 'ogSH8_09', name: '{ogsh809}'},
                10: {href: 'ogSH8_10', name: '{ogsh810}'},
                11: {href: 'ogSH8_11', name: '{ogsh811}'},
                12: {href: 'ogSH8_12', name: '{ogsh812}'}
              }
            },
            06: {href: 'ogFiles', name: '{files}', files: true}
          }
        },
        02:
        {
          path: 'rgsh2',
          nav : 'rgsh2Nav',
          cnav: 'rgsh2NavClosed',
          name: '{fanrgsh2}',
          mapName: '{fanrgsh2_map}',
          anchorName: '{fanrgsh2_anchor}',
          cont: 'rgsh2Content',
          size: 'bignav',
          childs:
          {
            01: {href: 'rgsh2FAQ'    , name: '{faq}'    },
            02: {href: 'rgsh2Vvod'   , name: '{intro}'  },
            03: {href: 'rgsh2Version', name: '{version}'}
          }
        },
        03:
        {
          path: 'all',
          nav : 'shAllNav',
          cnav: 'shAllNavClosed',
          name: '{fanplot}',
          mapName: '{fanplot_map}',
          anchorName: '{fanplot_anchor}',
          cont: 'shAllContent',
          size: 'middlenav',
          childs:
          {
            01: {href: 'shAllBeware', name: '{beware}'},
            02: {href: 'shAllVvod'  , name: '{intro}'},
            03:
            {
              href: 'shAllMech',
              path: 'shAllMech',
              name: '{mech}',
              shortName: '{mech_short}',
              tree: true,
              childs:
              {
                01: {href: 'shAllMech_1'   , name: '{allmech1}'   , header: true},
                02: {href: 'shAllMech_1_01', name: '{allmech1_01}'},
                03: {href: 'shAllMech_1_02', name: '{allmech1_02}'},
                04: {href: 'shAllMech_1_03', name: '{allmech1_03}'},
                05: {href: 'shAllMech_1_04', name: '{allmech1_04}'},
                06: {href: 'shAllMech_1_05', name: '{allmech1_05}'},
                07: {href: 'shAllMech_1_06', name: '{allmech1_06}'},
                08: {href: 'shAllMech_1_07', name: '{allmech1_07}'},
                09: {href: 'shAllMech_1_08', name: '{allmech1_08}'},
                10: {href: 'shAllMech_1_09', name: '{allmech1_09}'},
                11: {href: 'shAllMech_1_10', name: '{allmech1_10}'},
                12: {href: 'shAllMech_1_11', name: '{allmech1_11}'},
                13: {href: 'shAllMech_1_12', name: '{allmech1_12}'},
                14: {href: 'shAllMech_1_13', name: '{allmech1_13}'},
                15: {href: 'shAllMech_1_14', name: '{allmech1_14}'},
                16: {href: 'shAllMech_1_15', name: '{allmech1_15}'},
                17: {href: 'shAllMech_1_16', name: '{allmech1_16}'},
                18: {href: 'shAllMech_1_17', name: '{allmech1_17}'},
                19: {href: 'shAllMech_1_18', name: '{allmech1_18}'},
                20: {href: 'shAllMech_1_19', name: '{allmech1_19}'},
                21: {href: 'shAllMech_1_20', name: '{allmech1_20}'},
                22: {href: 'shAllMech_2'   , name: '{allmech2}'   , header: true},
                23: {href: 'shAllMech_2_1' , name: '{allmech2_1}' },
                24: {href: 'shAllMech_2_2' , name: '{allmech2_2}' },
                25: {href: 'shAllMech_2_3' , name: '{allmech2_3}' },
                26: {href: 'shAllMech_3'   , name: '{allmech3}'   , header: true},
              }
            },
            04:
            {
              href: 'shAllRelig',
              path: 'shAllRelig',
              name: '{relig}',
              anchorName: '{relig_anch}',
              shortName: '{relig_short}',
              def: 'shAllReligContent',
              tree: true,
              childs:
              {
                01: {href: 'shAllRelig_01'   , name: '{allrelig01}'   , header: true},
                02: {href: 'shAllRelig_01_1' , name: '{allrelig01_1}' },
                03: {href: 'shAllRelig_01_2' , name: '{allrelig01_2}' },
                04: {href: 'shAllRelig_01_3' , name: '{allrelig01_3}' },
                05: {href: 'shAllRelig_01_4' , name: '{allrelig01_4}' },
                06: {href: 'shAllRelig_01_5' , name: '{allrelig01_5}' },
                07: {href: 'shAllRelig_01_6' , name: '{allrelig01_6}' },
                08: {href: 'shAllRelig_01_7' , name: '{allrelig01_7}' },
                09: {href: 'shAllRelig_01_8' , name: '{allrelig01_8}' },
                10: {href: 'shAllRelig_01_9' , name: '{allrelig01_9}' },
                11: {href: 'shAllRelig_02'   , name: '{allrelig02}'   , header: true},
                12: {href: 'shAllRelig_02_1' , name: '{allrelig02_1}' },
                13: {href: 'shAllRelig_03'   , name: '{allrelig03}'   , header: true},
                14: {href: 'shAllRelig_03_1' , name: '{allrelig03_1}' },
                15: {href: 'shAllRelig_03_2' , name: '{allrelig03_2}' },
                16: {href: 'shAllRelig_03_3' , name: '{allrelig03_3}' },
                17: {href: 'shAllRelig_04'   , name: '{allrelig04}'   , header: true},
                18: {href: 'shAllRelig_04_1' , name: '{allrelig04_1}' },
                19: {href: 'shAllRelig_04_2' , name: '{allrelig04_2}' },
                20: {href: 'shAllRelig_04_3' , name: '{allrelig04_3}' } ,
                21: {href: 'shAllRelig_04_4' , name: '{allrelig04_4}' },
                22: {href: 'shAllRelig_05'   , name: '{allrelig05}'   , header: true},
                23: {href: 'shAllRelig_06'   , name: '{allrelig06}'   , header: true},
                24: {href: 'shAllRelig_06_1' , name: '{allrelig06_1}' },
                25: {href: 'shAllRelig_06_2' , name: '{allrelig06_2}' },
                26: {href: 'shAllRelig_06_3' , name: '{allrelig06_3}' },
                27: {href: 'shAllRelig_06_4' , name: '{allrelig06_4}' },
                28: {href: 'shAllRelig_06_5' , name: '{allrelig06_5}' },
                29: {href: 'shAllRelig_07'   , name: '{allrelig07}'   , header: true},
                30: {href: 'shAllRelig_07_1' , name: '{allrelig07_1}' },
                31: {href: 'shAllRelig_07_2' , name: '{allrelig07_2}' },
                32: {href: 'shAllRelig_07_3' , name: '{allrelig07_3}' },
                33: {href: 'shAllRelig_07_4' , name: '{allrelig07_4}' },
                34: {href: 'shAllRelig_07_5' , name: '{allrelig07_5}' },
                35: {href: 'shAllRelig_07_6' , name: '{allrelig07_6}' },
                36: {href: 'shAllRelig_07_7' , name: '{allrelig07_7}' },
                37: {href: 'shAllRelig_08'   , name: '{allrelig08}'   , header: true},
                38: {href: 'shAllRelig_08_1' , name: '{allrelig08_1}' },
                39: {href: 'shAllRelig_08_2' , name: '{allrelig08_2}' },
                40: {href: 'shAllRelig_08_3' , name: '{allrelig08_3}' },
                41: {href: 'shAllRelig_08_4' , name: '{allrelig08_4}' },
                42: {href: 'shAllRelig_08_5' , name: '{allrelig08_5}' },
                43: {href: 'shAllRelig_08_6' , name: '{allrelig08_6}' },
                44: {href: 'shAllRelig_08_7' , name: '{allrelig08_7}' },
                45: {href: 'shAllRelig_09'   , name: '{allrelig09}'   , header: true},
                46: {href: 'shAllRelig_09_1' , name: '{allrelig09_1}' },
                47: {href: 'shAllRelig_09_2' , name: '{allrelig09_2}' },
                48: {href: 'shAllRelig_09_3' , name: '{allrelig09_3}' },
                49: {href: 'shAllRelig_09_4' , name: '{allrelig09_4}' },
                50: {href: 'shAllRelig_09_5' , name: '{allrelig09_5}' },
                51: {href: 'shAllRelig_10'   , name: '{allrelig10}'   , header: true},
                52: {href: 'shAllRelig_10_1' , name: '{allrelig10_1}' },
                53: {href: 'shAllRelig_10_2' , name: '{allrelig10_2}' },
                54: {href: 'shAllRelig_10_3' , name: '{allrelig10_3}' },
                55: {href: 'shAllRelig_10_4' , name: '{allrelig10_4}' },
                56: {href: 'shAllRelig_11'   , name: '{allrelig11}'   , header: true},
                57: {href: 'shAllRelig_11_1' , name: '{allrelig11_1}' },
                58: {href: 'shAllRelig_11_2' , name: '{allrelig11_2}' },
                59: {href: 'shAllRelig_11_3' , name: '{allrelig11_3}' },
                60: {href: 'shAllRelig_11_4' , name: '{allrelig11_4}' },
                61: {href: 'shAllRelig_11_5' , name: '{allrelig11_5}' },
                62: {href: 'shAllRelig_12'   , name: '{allrelig12}'   , header: true},
                63: {href: 'shAllRelig_12_01', name: '{allrelig12_01}'},
                64: {href: 'shAllRelig_12_02', name: '{allrelig12_02}'},
                65: {href: 'shAllRelig_12_03', name: '{allrelig12_03}'},
                66: {href: 'shAllRelig_12_04', name: '{allrelig12_04}'},
                67: {href: 'shAllRelig_12_05', name: '{allrelig12_05}'},
                68: {href: 'shAllRelig_12_06', name: '{allrelig12_06}'},
                69: {href: 'shAllRelig_12_07', name: '{allrelig12_07}'},
                70: {href: 'shAllRelig_12_08', name: '{allrelig12_08}'},
                71: {href: 'shAllRelig_12_09', name: '{allrelig12_09}'},
                72: {href: 'shAllRelig_12_10', name: '{allrelig12_10}'},
                73: {href: 'shAllRelig_12_11', name: '{allrelig12_11}'},
                74: {href: 'shAllRelig_12_12', name: '{allrelig12_12}'},
                75: {href: 'shAllRelig_12_13', name: '{allrelig12_13}'},
                76: {href: 'shAllRelig_12_14', name: '{allrelig12_14}'},
                77: {href: 'shAllRelig_12_15', name: '{allrelig12_15}'},
                78: {href: 'shAllRelig_12_16', name: '{allrelig12_16}'},
                79: {href: 'shAllRelig_13'   , name: '{allrelig13}'   , header: true},
                80: {href: 'shAllRelig_13_1' , name: '{allrelig13_1}' },
                81: {href: 'shAllRelig_13_2' , name: '{allrelig13_2}' },
                82: {href: 'shAllRelig_13_3' , name: '{allrelig13_3}' },
                83: {href: 'shAllRelig_13_4' , name: '{allrelig13_4}' }
              }
            },
            05:
            {
              href: 'shAllSilentHill',
              path: 'shAllSilentHill',
              name: '{allsh}',
              shortName: '{allsh_short}',
              def: 'shAllSilentHillContent',
              tree: true,
              childs:
              {
                01: {href: 'shAllSilentHill_1_1' , name: '{allsh1_1}' },
                02: {href: 'shAllSilentHill_1_2' , name: '{allsh1_2}' },
                03: {href: 'shAllSilentHill_2'   , name: '{allsh2}'   , header: true},
                04: {href: 'shAllSilentHill_2_1' , name: '{allsh2_1}' },
                05: {href: 'shAllSilentHill_2_2' , name: '{allsh2_2}' },
                06: {href: 'shAllSilentHill_2_3' , name: '{allsh2_3}' },
                07: {href: 'shAllSilentHill_3'   , name: '{allsh3}'   , header: true},
                08: {href: 'shAllSilentHill_3_01', name: '{allsh3_01}'},
                09: {href: 'shAllSilentHill_3_02', name: '{allsh3_02}'},
                10: {href: 'shAllSilentHill_3_03', name: '{allsh3_03}'},
                11: {href: 'shAllSilentHill_3_04', name: '{allsh3_04}'},
                12: {href: 'shAllSilentHill_3_05', name: '{allsh3_05}'},
                13: {href: 'shAllSilentHill_3_06', name: '{allsh3_06}'},
                14: {href: 'shAllSilentHill_3_07', name: '{allsh3_07}'},
                15: {href: 'shAllSilentHill_3_08', name: '{allsh3_08}'},
                16: {href: 'shAllSilentHill_3_09', name: '{allsh3_09}'},
                17: {href: 'shAllSilentHill_3_10', name: '{allsh3_10}'},
                18: {href: 'shAllSilentHill_3_11', name: '{allsh3_11}'},
                19: {href: 'shAllSilentHill_3_12', name: '{allsh3_12}'},
                20: {href: 'shAllSilentHill_3_13', name: '{allsh3_13}'},
                21: {href: 'shAllSilentHill_3_14', name: '{allsh3_14}'},
                22: {href: 'shAllSilentHill_3_15', name: '{allsh3_15}'},
                23: {href: 'shAllSilentHill_3_16', name: '{allsh3_16}'},
                24: {href: 'shAllSilentHill_3_17', name: '{allsh3_17}'},
                25: {href: 'shAllSilentHill_3_18', name: '{allsh3_18}'},
                26: {href: 'shAllSilentHill_3_19', name: '{allsh3_19}'},
                27: {href: 'shAllSilentHill_3_20', name: '{allsh3_20}'},
                28: {href: 'shAllSilentHill_3_21', name: '{allsh3_21}'},
                29: {href: 'shAllSilentHill_3_22', name: '{allsh3_22}'},
                30: {href: 'shAllSilentHill_3_23', name: '{allsh3_23}'},
                31: {href: 'shAllSilentHill_3_24', name: '{allsh3_24}'},
                32: {href: 'shAllSilentHill_3_25', name: '{allsh3_25}'},
                33: {href: 'shAllSilentHill_4'   , name: '{allsh4}'   , header: true},
                34: {href: 'shAllSilentHill_4_1' , name: '{allsh4_1}' },
                35: {href: 'shAllSilentHill_4_2' , name: '{allsh4_2}' },
                36: {href: 'shAllSilentHill_4_3' , name: '{allsh4_3}' },
                37: {href: 'shAllSilentHill_4_4' , name: '{allsh4_4}' },
                38: {href: 'shAllSilentHill_4_5' , name: '{allsh4_5}' },
                39: {href: 'shAllSilentHill_4_6' , name: '{allsh4_6}' },
                40: {href: 'shAllSilentHill_5'   , name: '{allsh5}'   , header: true},
                41: {href: 'shAllSilentHill_5_1' , name: '{allsh5_1}' },
                42: {href: 'shAllSilentHill_5_2' , name: '{allsh5_2}' }
              }
            },
            06:
            {
              href: 'shAllPersonAnal',
              path: 'shAllPersonAnal',
              name: '{personanal}',
              shortName: '{persons_short}',
              def: 'shAllPersonAnalContent',
              tree: true,
              childs:
              {
                01 : {href: 'shAllPersonAnal_1'   , name: '{allperson1}', anchorName: '{allpers1_anch}', header: true},
                02 : {href: 'shAllPersonAnal_1_01', name: '{allperson1_01}'},
                03 : {href: 'shAllPersonAnal_1_02', name: '{allperson1_02}'},
                04 : {href: 'shAllPersonAnal_1_03', name: '{allperson1_03}'},
                05 : {href: 'shAllPersonAnal_1_04', name: '{allperson1_04}'},
                06 : {href: 'shAllPersonAnal_1_05', name: '{allperson1_05}'},
                07 : {href: 'shAllPersonAnal_1_06', name: '{allperson1_06}'},
                08 : {href: 'shAllPersonAnal_1_07', name: '{allperson1_07}'},
                09 : {href: 'shAllPersonAnal_1_08', name: '{allperson1_08}'},
                10 : {href: 'shAllPersonAnal_1_09', name: '{allperson1_09}'},
                11 : {href: 'shAllPersonAnal_1_10', name: '{allperson1_10}'},
                12 : {href: 'shAllPersonAnal_1_11', name: '{allperson1_11}'},
                13 : {href: 'shAllPersonAnal_2'   , name: '{allperson2}', anchorName: '{allpers2_anch}', header: true},
                14 : {href: 'shAllPersonAnal_2_01', name: '{allperson2_01}'},
                15 : {href: 'shAllPersonAnal_2_02', name: '{allperson2_02}'},
                16 : {href: 'shAllPersonAnal_2_03', name: '{allperson2_03}'},
                17 : {href: 'shAllPersonAnal_2_04', name: '{allperson2_04}'},
                18 : {href: 'shAllPersonAnal_2_05', name: '{allperson2_05}'},
                19 : {href: 'shAllPersonAnal_2_06', name: '{allperson2_06}'},
                20 : {href: 'shAllPersonAnal_2_07', name: '{allperson2_07}'},
                21 : {href: 'shAllPersonAnal_2_08', name: '{allperson2_08}'},
                22 : {href: 'shAllPersonAnal_2_09', name: '{allperson2_09}'},
                23 : {href: 'shAllPersonAnal_2_10', name: '{allperson2_10}'},
                24 : {href: 'shAllPersonAnal_2_11', name: '{allperson2_11}'},
                25 : {href: 'shAllPersonAnal_2_12', name: '{allperson2_12}'},
                26 : {href: 'shAllPersonAnal_2_13', name: '{allperson2_13}'},
                27 : {href: 'shAllPersonAnal_2_14', name: '{allperson2_14}'},
                28 : {href: 'shAllPersonAnal_2_15', name: '{allperson2_15}'},
                29 : {href: 'shAllPersonAnal_2_16', name: '{allperson2_16}'},
                30 : {href: 'shAllPersonAnal_2_17', name: '{allperson2_17}'},
                31 : {href: 'shAllPersonAnal_2_18', name: '{allperson2_18}'},
                32 : {href: 'shAllPersonAnal_2_19', name: '{allperson2_19}'},
                33 : {href: 'shAllPersonAnal_3'   , name: '{allperson3}', anchorName: '{allpers3_anch}', header: true},
                34 : {href: 'shAllPersonAnal_3_01', name: '{allperson3_01}'},
                35 : {href: 'shAllPersonAnal_3_02', name: '{allperson3_02}'},
                36 : {href: 'shAllPersonAnal_3_03', name: '{allperson3_03}'},
                37 : {href: 'shAllPersonAnal_3_04', name: '{allperson3_04}'},
                38 : {href: 'shAllPersonAnal_3_05', name: '{allperson3_05}'},
                39 : {href: 'shAllPersonAnal_3_06', name: '{allperson3_06}'},
                40 : {href: 'shAllPersonAnal_3_07', name: '{allperson3_07}'},
                41 : {href: 'shAllPersonAnal_3_08', name: '{allperson3_08}'},
                42 : {href: 'shAllPersonAnal_3_09', name: '{allperson3_09}'},
                43 : {href: 'shAllPersonAnal_3_10', name: '{allperson3_10}'},
                44 : {href: 'shAllPersonAnal_3_11', name: '{allperson3_11}'},
                45 : {href: 'shAllPersonAnal_3_12', name: '{allperson3_12}'},
                46 : {href: 'shAllPersonAnal_3_13', name: '{allperson3_13}'},
                47 : {href: 'shAllPersonAnal_3_14', name: '{allperson3_14}'},
                48 : {href: 'shAllPersonAnal_3_15', name: '{allperson3_15}'},
                49 : {href: 'shAllPersonAnal_4'   , name: '{allperson4}', anchorName: '{allpers4_anch}', header: true},
                50 : {href: 'shAllPersonAnal_4_01', name: '{allperson4_01}'},
                51 : {href: 'shAllPersonAnal_4_02', name: '{allperson4_02}'},
                52 : {href: 'shAllPersonAnal_4_03', name: '{allperson4_03}'},
                53 : {href: 'shAllPersonAnal_4_04', name: '{allperson4_04}'},
                54 : {href: 'shAllPersonAnal_4_05', name: '{allperson4_05}'},
                55 : {href: 'shAllPersonAnal_4_06', name: '{allperson4_06}'},
                56 : {href: 'shAllPersonAnal_4_07', name: '{allperson4_07}'},
                57 : {href: 'shAllPersonAnal_4_08', name: '{allperson4_08}'},
                58 : {href: 'shAllPersonAnal_4_09', name: '{allperson4_09}'},
                59 : {href: 'shAllPersonAnal_4_10', name: '{allperson4_10}'},
                60 : {href: 'shAllPersonAnal_4_11', name: '{allperson4_11}'},
                61 : {href: 'shAllPersonAnal_4_12', name: '{allperson4_12}'},
                62 : {href: 'shAllPersonAnal_4_13', name: '{allperson4_13}'},
                63 : {href: 'shAllPersonAnal_4_14', name: '{allperson4_14}'},
                64 : {href: 'shAllPersonAnal_4_15', name: '{allperson4_15}'},
                65 : {href: 'shAllPersonAnal_4_16', name: '{allperson4_16}'},
                66 : {href: 'shAllPersonAnal_4_17', name: '{allperson4_17}'},
                67 : {href: 'shAllPersonAnal_4_18', name: '{allperson4_18}'},
                68 : {href: 'shAllPersonAnal_4_19', name: '{allperson4_19}'},
                69 : {href: 'shAllPersonAnal_4_20', name: '{allperson4_20}'},
                70 : {href: 'shAllPersonAnal_4_21', name: '{allperson4_21}'},
                71 : {href: 'shAllPersonAnal_4_22', name: '{allperson4_22}'},
                72 : {href: 'shAllPersonAnal_4_23', name: '{allperson4_23}'},
                73 : {href: 'shAllPersonAnal_4_24', name: '{allperson4_24}'},
                74 : {href: 'shAllPersonAnal_4_25', name: '{allperson4_25}'},
                75 : {href: 'shAllPersonAnal_4_26', name: '{allperson4_26}'},
                76 : {href: 'shAllPersonAnal_5'   , name: '{allperson5}'   , header: true},
                77 : {href: 'shAllPersonAnal_5_1' , name: '{allperson5_1}' },
                78 : {href: 'shAllPersonAnal_5_2' , name: '{allperson5_2}' },
                79 : {href: 'shAllPersonAnal_5_3' , name: '{allperson5_3}' },
                80 : {href: 'shAllPersonAnal_5_4' , name: '{allperson5_4}' },
                81 : {href: 'shAllPersonAnal_5_5' , name: '{allperson5_5}' },
                82 : {href: 'shAllPersonAnal_6'   , name: '{allperson6}'   , header: true},
                83 : {href: 'shAllPersonAnal_6_1' , name: '{allperson6_1}' },
                84 : {href: 'shAllPersonAnal_6_2' , name: '{allperson6_2}' },
                85 : {href: 'shAllPersonAnal_6_3' , name: '{allperson6_3}' },
                86 : {href: 'shAllPersonAnal_6_4' , name: '{allperson6_4}' },
                87 : {href: 'shAllPersonAnal_7'   , name: '{allperson7}'   , header: true},
                88 : {href: 'shAllPersonAnal_7_1' , name: '{allperson7_1}' },
                89 : {href: 'shAllPersonAnal_7_2' , name: '{allperson7_2}' },
                90 : {href: 'shAllPersonAnal_7_3' , name: '{allperson7_3}' },
                91 : {href: 'shAllPersonAnal_7_4' , name: '{allperson7_4}' },
                92 : {href: 'shAllPersonAnal_7_5' , name: '{allperson7_5}' },
                93 : {href: 'shAllPersonAnal_8'   , name: '{allperson8}'   , header: true},
                94 : {href: 'shAllPersonAnal_8_1' , name: '{allperson8_1}' },
                95 : {href: 'shAllPersonAnal_8_2' , name: '{allperson8_2}' },
                96 : {href: 'shAllPersonAnal_8_3' , name: '{allperson8_3}' },
                97 : {href: 'shAllPersonAnal_9'   , name: '{allperson9}'   , header: true},
                98 : {href: 'shAllPersonAnal_9_1' , name: '{allperson9_1}' },
                99 : {href: 'shAllPersonAnal_9_2' , name: '{allperson9_2}' },
                100: {href: 'shAllPersonAnal_9_3' , name: '{allperson9_3}' },
                101: {href: 'shAllPersonAnal_9_4' , name: '{allperson9_4}' },
                102: {href: 'shAllPersonAnal_9_5' , name: '{allperson9_5}' },
                103: {href: 'shAllPersonAnal_9_6' , name: '{allperson9_6}' }
              }
            },
            07:
            {
              href: 'shAllDemons',
              path: 'shAllDemons',
              name: '{demons}',
              shortName: '{demons_short}',
              def: 'shAllDemonsContent',
              tree: true,
              childs:
              {
                01: {href: 'shAllDemons_1'   , name: '{alldemons1}'   , header: true},
                02: {href: 'shAllDemons_1_1' , name: '{alldemons1_1}' },
                03: {href: 'shAllDemons_1_2' , name: '{alldemons1_2}' },
                04: {href: 'shAllDemons_2'   , name: '{alldemons2}'   , anchorName: '{alldemons2_anch}', header: true},
                05: {href: 'shAllDemons_2_01', name: '{alldemons2_01}'},
                06: {href: 'shAllDemons_2_02', name: '{alldemons2_02}'},
                07: {href: 'shAllDemons_2_03', name: '{alldemons2_03}'},
                08: {href: 'shAllDemons_2_04', name: '{alldemons2_04}'},
                09: {href: 'shAllDemons_2_05', name: '{alldemons2_05}'},
                10: {href: 'shAllDemons_2_06', name: '{alldemons2_06}'},
                11: {href: 'shAllDemons_2_07', name: '{alldemons2_07}'},
                12: {href: 'shAllDemons_2_08', name: '{alldemons2_08}'},
                13: {href: 'shAllDemons_2_09', name: '{alldemons2_09}'},
                14: {href: 'shAllDemons_2_10', name: '{alldemons2_10}'},
                15: {href: 'shAllDemons_2_11', name: '{alldemons2_11}'},
                16: {href: 'shAllDemons_2_12', name: '{alldemons2_12}'},
                17: {href: 'shAllDemons_2_13', name: '{alldemons2_13}'},
                18: {href: 'shAllDemons_2_14', name: '{alldemons2_14}'},
                19: {href: 'shAllDemons_2_15', name: '{alldemons2_15}'},
                20: {href: 'shAllDemons_3'   , name: '{alldemons3}'   , anchorName: '{alldemons3_anch}', header: true},
                21: {href: 'shAllDemons_3_01', name: '{alldemons3_01}'},
                22: {href: 'shAllDemons_3_02', name: '{alldemons3_02}'},
                23: {href: 'shAllDemons_3_03', name: '{alldemons3_03}'},
                24: {href: 'shAllDemons_3_04', name: '{alldemons3_04}'},
                25: {href: 'shAllDemons_3_05', name: '{alldemons3_05}'},
                26: {href: 'shAllDemons_3_06', name: '{alldemons3_06}'},
                27: {href: 'shAllDemons_3_07', name: '{alldemons3_07}'},
                28: {href: 'shAllDemons_3_08', name: '{alldemons3_08}'},
                29: {href: 'shAllDemons_3_09', name: '{alldemons3_09}'},
                30: {href: 'shAllDemons_3_10', name: '{alldemons3_10}'},
                31: {href: 'shAllDemons_4'   , name: '{alldemons4}'   , anchorName: '{alldemons4_anch}', header: true},
                32: {href: 'shAllDemons_4_01', name: '{alldemons4_01}'},
                33: {href: 'shAllDemons_4_02', name: '{alldemons4_02}'},
                34: {href: 'shAllDemons_4_03', name: '{alldemons4_03}'},
                35: {href: 'shAllDemons_4_04', name: '{alldemons4_04}'},
                36: {href: 'shAllDemons_4_05', name: '{alldemons4_05}'},
                37: {href: 'shAllDemons_4_06', name: '{alldemons4_06}'},
                38: {href: 'shAllDemons_4_07', name: '{alldemons4_07}'},
                39: {href: 'shAllDemons_4_08', name: '{alldemons4_08}'},
                40: {href: 'shAllDemons_4_09', name: '{alldemons4_09}'},
                41: {href: 'shAllDemons_4_10', name: '{alldemons4_10}'},
                42: {href: 'shAllDemons_4_11', name: '{alldemons4_11}'},
                43: {href: 'shAllDemons_4_12', name: '{alldemons4_12}'},
                44: {href: 'shAllDemons_4_13', name: '{alldemons4_13}'},
                45: {href: 'shAllDemons_4_14', name: '{alldemons4_14}'},
                46: {href: 'shAllDemons_4_15', name: '{alldemons4_15}'},
                47: {href: 'shAllDemons_5'   , name: '{alldemons5}'   , anchorName: '{alldemons5_anch}', header: true},
                48: {href: 'shAllDemons_5_01', name: '{alldemons5_01}'},
                49: {href: 'shAllDemons_5_02', name: '{alldemons5_02}'},
                50: {href: 'shAllDemons_5_03', name: '{alldemons5_03}'},
                51: {href: 'shAllDemons_5_04', name: '{alldemons5_04}'},
                52: {href: 'shAllDemons_5_05', name: '{alldemons5_05}'},
                53: {href: 'shAllDemons_5_06', name: '{alldemons5_06}'},
                54: {href: 'shAllDemons_5_07', name: '{alldemons5_07}'},
                55: {href: 'shAllDemons_5_08', name: '{alldemons5_08}'},
                56: {href: 'shAllDemons_5_09', name: '{alldemons5_09}'},
                57: {href: 'shAllDemons_5_10', name: '{alldemons5_10}'},
                58: {href: 'shAllDemons_5_11', name: '{alldemons5_11}'},
                59: {href: 'shAllDemons_5_12', name: '{alldemons5_12}'},
                60: {href: 'shAllDemons_5_13', name: '{alldemons5_13}'},
                61: {href: 'shAllDemons_5_14', name: '{alldemons5_14}'},
                62: {href: 'shAllDemons_5_15', name: '{alldemons5_15}'}
              }
            },
            08:
            {
              href: 'shAllFilm',
              path: 'shAllFilm',
              name: '{filmanal}',
              def: 'shAllFilmContent',
              childs:
              {
                01: {href: 'shAllFilm_1', name: '{allfilm1}'},
                02: {href: 'shAllFilm_2', name: '{allfilm2}'},
                03: {href: 'shAllFilm_3', name: '{allfilm3}'},
                04: {href: 'shAllFilm_4', name: '{allfilm4}'}
              }
            },
            09:
            {
              href: 'shAllFaq',
              path: 'shAllFaq',
              name: '{faq}',
              def: 'shAllFaqContent',
              childs:
              {
                01: {href: 'shAllFaq_1', name: '{allfaq1}'},
                02: {href: 'shAllFaq_2', name: '{allfaq2}'},
                03: {href: 'shAllFaq_3', name: '{allfaq3}'},
                04: {href: 'shAllFaq_4', name: '{allfaq4}'},
                05: {href: 'shAllFaq_5', name: '{allfaq5}'},
                06: {href: 'shAllFaq_6', name: '{allfaq6}'}
              }
            }
          }
        },
        04:
        {
          path: 'am',
          nav : 'amNav',
          cnav: 'amNavClosed',
          name: '{fanam}',
          mapName: '{fanam_map}',
          anchorName: '{fanam_anchor}',
          cont: 'amContent',
          size: 'middlenav',
          childs:
          {
            01:
            {
              href: 'amCommon',
              path: 'amCommon',
              name: '{generalinfo}',
              childs:
              {
                01: {href: 'amCommon_1', name: '{amcommon1}'},
                02: {href: 'amCommon_2', name: '{amcommon2}'},
                03: {href: 'amCommon_3', name: '{amcommon3}'}
              }
            },
            02:
            {
              href: 'amSH2',
              path: 'amSH2',
              name: '{artmoney2}',
              anchorName: '{artmoney2_anch}',
              def: 'amSH2Content',
              childs:
              {
                01: {href: 'amSH2_1', name: '{amsh21}'},
                02: {href: 'amSH2_2', name: '{amsh22}'},
                03: {href: 'amSH2_3', name: '{amsh23}'},
                04: {href: 'amSH2_4', name: '{amsh24}'},
                05: {href: 'amSH2_5', name: '{amsh25}'}
              }
            },
            03:
            {
              href: 'amSH3',
              path: 'amSH3',
              name: '{artmoney3}',
              anchorName: '{artmoney3_anch}',
              childs:
              {
                01: {href: 'amSH3_1', name: '{amsh31}'},
                02: {href: 'amSH3_2', name: '{amsh32}'},
                03: {href: 'amSH3_3', name: '{amsh33}'},
                04: {href: 'amSH3_4', name: '{amsh34}'},
                05: {href: 'amSH3_5', name: '{amsh35}'}
              }
            },
            04: {href: 'amMonster', name: '{monster}', separ: '{media}'   },
            05: {href: 'amFiles'  , name: '{files}'  , files: true}
          }
        },
        05:
        {
          path: 'rel',
          nav : 'relNav',
          cnav: 'relNavClosed',
          name: '{fanrel}',
          mapName: '{fanrel_map}',
          anchorName: '{fanrel_anchor}',
          cont: 'relContent',
          size: 'middlenav',
          childs:
          {
            01: {href: 'relVvod'  , name: '{intro}'     },
            02: {href: 'relMetal' , name: '{metalgear}' },
            03: {href: 'relSiren' , name: '{forbidden}' },
            04: {href: 'relFatal' , name: '{fatalframe}'},
            05: {href: 'relGround', name: '{haunting}'  }
          }
        },
        06:
        {
          path: 'novels',
          nav : 'novelsNav',
          cnav: 'novelsNavClosed',
          name: '{fannovel}',
          mapName: '{fannovel_map}',
          anchorName: '{fannovel_anchor}',
          cont: 'novelsContent',
          separ: '{fanart}',
          childs:
          {
            00: {href: '', name: '', separ: '{SH1SH3}'},
            01:
            {
              href: 'shnovel',
              path: 'shnovel',
              name: '{novelsh}',
              def: 'shnovelContent',
              tree: true,
              childs:
              {
                01: {href: 'shnovelPreface'    , name: '{avtorpreface}', mapName: '{avtorpreface_m}', anchorName: '{avtorpreface_m}', header: true                                },
                02: {href: 'shnovelDelusion'   , name: '{novelsh_1}'   , mapName: '{novelsh_1_map}' , anchorName: '{novelsh_1_map}' , shortName: '{novelsh_1_short}', header: true},
                03: {href: 'shnovelDelusion_01', name: '{chapter01}'   },
                04: {href: 'shnovelDelusion_02', name: '{chapter02}'   },
                05: {href: 'shnovelDelusion_03', name: '{chapter03}'   },
                06: {href: 'shnovelDelusion_04', name: '{chapter04}'   },
                07: {href: 'shnovelDelusion_05', name: '{chapter05}'   },
                08: {href: 'shnovelDelusion_06', name: '{chapter06}'   },
                09: {href: 'shnovelDelusion_07', name: '{chapter07}'   },
                10: {href: 'shnovelDelusion_08', name: '{chapter08}'   },
                11: {href: 'shnovelDelusion_09', name: '{chapter09}'   },
                12: {href: 'shnovelDelusion_10', name: '{chapter10}'   },
                13: {href: 'shnovelDelusion_11', name: '{chapter11}'   },
                14: {href: 'shnovelDelusion_12', name: '{chapter12}'   },
                15: {href: 'shnovelDelusion_13', name: '{chapter13}'   },
                16: {href: 'shnovelDelusion_14', name: '{chapter14}'   },
                17: {href: 'shnovelDelusion_15', name: '{chapter15}'   },
                18: {href: 'shnovelDelusion_16', name: '{chapter16}'   },
                19: {href: 'shnovelDelusion_17', name: '{chapter17}'   },
                20: {href: 'shnovelDelusion_18', name: '{chapter18}'   },
                21: {href: 'shnovelDelusion_19', name: '{chapter19}'   },
                22: {href: 'shnovelDelusion_20', name: '{chapter20}'   },
                23: {href: 'shnovelDelusion_21', name: '{chapter21}'   },
                24: {href: 'shnovelDelusion_22', name: '{chapter22}'   },
                25: {href: 'shnovelDelusion_23', name: '{chapter23}'   },
                26: {href: 'shnovelDelusion_24', name: '{chapter24}'   },
                27: {href: 'shnovelBook'       , name: '{novelsh_2}'   , mapName: '{novelsh_2_map}' , anchorName: '{novelsh_2_map}' , shortName: '{novelsh_2_short}', header: true},
                28: {href: 'shnovelGod'        , name: '{novelsh_3}'   , mapName: '{novelsh_3_map}' , anchorName: '{novelsh_3_map}' , shortName: '{novelsh_3_short}', header: true},
                29: {href: 'shnovelGod_01'     , name: '{chapter01}'   },
                30: {href: 'shnovelGod_02'     , name: '{chapter02}'   },
                31: {href: 'shnovelGod_03'     , name: '{chapter03}'   },
                32: {href: 'shnovelGod_04'     , name: '{chapter04}'   },
                33: {href: 'shnovelGod_05'     , name: '{chapter05}'   },
                34: {href: 'shnovelGod_06'     , name: '{chapter06}'   },
                35: {href: 'shnovelGod_07'     , name: '{chapter07}'   },
                36: {href: 'shnovelGod_08'     , name: '{chapter08}'   },
                37: {href: 'shnovelGod_09'     , name: '{chapter09}'   },
                38: {href: 'shnovelGod_10'     , name: '{chapter10}'   },
                39: {href: 'shnovelGod_11'     , name: '{chapter11}'   },
                40: {href: 'shnovelGod_12'     , name: '{chapter12}'   },
                41: {href: 'shnovelGod_13'     , name: '{chapter13}'   },
                42: {href: 'shnovelGod_14'     , name: '{chapter14}'   },
                43: {href: 'shnovelGod_15'     , name: '{chapter15}'   },
                44: {href: 'shnovelGod_16'     , name: '{chapter16}'   },
                45: {href: 'shnovelGod_17'     , name: '{chapter17}'   },
                46: {href: 'shnovelGod_18'     , name: '{chapter18}'   },
                47: {href: 'shnovelGod_19'     , name: '{chapter19}'   },
                48: {href: 'shnovelGod_20'     , name: '{chapter20}'   },
                49: {href: 'shnovelGod_21'     , name: '{chapter21}'   },
                50: {href: 'shnovelGod_22'     , name: '{chapter22}'   },
                51: {href: 'shnovelGod_23'     , name: '{chapter23}'   },
                52: {href: 'shnovelGod_24'     , name: '{chapter24}'   },
                53: {href: 'shnovelGod_25'     , name: '{chapter25}'   },
                54: {href: 'shnovelGod_26'     , name: '{chapter26}'   },
                55: {href: 'shnovelGod_27'     , name: '{chapter27}'   },
                56: {href: 'shnovelEpilog'     , name: '{epilog}'      , header: true}
              }
            },
            02:
            {
              href: 'shpsnovel',
              path: 'shpsnovel',
              name: '{postscript}',
              separ: '{sh2_short}',
              def: 'shpsnovelContent',
              tree: true,
              childs:
              {
                01: {href: 'shpsnovelEclipse'   , name: '{ps1}', mapName: '{ps1_map}', anchorName: '{ps1_map}', header: true},
                02: {href: 'shpsnovelEclipse_01', name: '{chapter01}'},
                03: {href: 'shpsnovelEclipse_02', name: '{chapter02}'},
                04: {href: 'shpsnovelEclipse_03', name: '{chapter03}'},
                05: {href: 'shpsnovelEclipse_04', name: '{chapter04}'},
                06: {href: 'shpsnovelEclipse_05', name: '{chapter05}'},
                07: {href: 'shpsnovelEclipse_06', name: '{chapter06}'},
                08: {href: 'shpsnovelEclipse_07', name: '{chapter07}'},
                09: {href: 'shpsnovelEclipse_08', name: '{chapter08}'},
                10: {href: 'shpsnovelEclipse_09', name: '{chapter09}'},
                11: {href: 'shpsnovelEclipse_10', name: '{chapter10}'},
                12: {href: 'shpsnovelEclipse_11', name: '{chapter11}'},
                13: {href: 'shpsnovelPicture'   , name: '{ps2}', mapName: '{ps2_map}', anchorName: '{ps2_map}', header: true},
                14: {href: 'shpsnovelPicture_12', name: '{chapter12}'},
                15: {href: 'shpsnovelPicture_13', name: '{chapter13}'},
                16: {href: 'shpsnovelPicture_14', name: '{chapter14}'},
                17: {href: 'shpsnovelPicture_15', name: '{chapter15}'},
                18: {href: 'shpsnovelPicture_16', name: '{chapter16}'},
                19: {href: 'shpsnovelPicture_17', name: '{chapter17}'},
                20: {href: 'shpsnovelPicture_18', name: '{chapter18}'},
                21: {href: 'shpsnovelPicture_19', name: '{chapter19}'},
                22: {href: 'shpsnovelPicture_20', name: '{chapter20}'},
                23: {href: 'shpsnovelPicture_21', name: '{chapter21}'},
                24: {href: 'shpsnovelPicture_22', name: '{chapter22}'},
                25: {href: 'shpsnovelPicture_23', name: '{chapter23}'},
                26: {href: 'shpsnovelPicture_24', name: '{chapter24}'},
                27: {href: 'shpsnovelPicture_25', name: '{chapter25}'},
                28: {href: 'shpsnovelEpilog'    , name: '{aftertext}', header: true}
              }
            },
            03:
            {
              href: 'sh2novel',
              path: 'sh2novel',
              name: '{novelsh2}',
              def: 'sh2novelContent',
              childs:
              {
                01: {href: 'sh2novelAbout'  , name: '{aboutbook}'},
                02: {href: 'sh2novelPreface', name: '{preface}'  },
                03: {href: 'sh2novel_01'    , name: '{novelsh21}'},
                04: {href: 'sh2novel_02'    , name: '{novelsh22}'},
                05: {href: 'sh2novel_03'    , name: '{novelsh23}'},
                06: {href: 'sh2novel_04'    , name: '{novelsh24}'},
                07: {href: 'sh2novel_05'    , name: '{novelsh25}'},
                08: {href: 'sh2novel_06'    , name: '{novelsh26}'},
                09: {href: 'sh2novel_07'    , name: '{novelsh27}'},
                10: {href: 'sh2novel_08'    , name: '{novelsh28}'},
                11: {href: 'sh2novel_09'    , name: '{novelsh29}'},
                12: {href: 'sh2novelEpilog' , name: '{aftertext}'}
              }
            },
            04:
            {
              href: 'sh2angela',
              path: 'sh2angela',
              name: '{novelangela}',
              def: 'sh2angelaContent',
              separ: '{sh4_short}',
              childs:
              {
                01: {href: 'sh2angelaPreface', name: '{fromavtor}'},
                02: {href: 'sh2angela_01'    , name: '{angela01}' },
                03: {href: 'sh2angela_02'    , name: '{angela02}' },
                04: {href: 'sh2angela_03'    , name: '{angela03}' },
                05: {href: 'sh2angela_04'    , name: '{angela04}' },
                06: {href: 'sh2angela_05'    , name: '{angela05}' },
                07: {href: 'sh2angela_06'    , name: '{angela06}' },
                08: {href: 'sh2angela_07'    , name: '{angela07}' },
                09: {href: 'sh2angela_08'    , name: '{angela08}' },
                10: {href: 'sh2angela_09'    , name: '{angela09}' },
                11: {href: 'sh2angela_10'    , name: '{angela10}' }
              }
            },
            05:
            {
              href: 'sh4novel',
              path: 'sh4novel',
              name: '{novelsh4}',
              def: 'sh4novelContent',
              tree: true,
              childs:
              {
                01: {href: 'sh4novelRoom'  , name: '{novelsh41}' , anchorName: '{novelsh41_anch}', header: true},
                02: {href: 'sh4novelRoom_1', name: '{novelsh411}', anchorName: '{novelsh411_an}'               },
                03: {href: 'sh4novelRoom_2', name: '{novelsh412}', anchorName: '{novelsh412_an}'               },
                04: {href: 'sh4novelRoom_3', name: '{novelsh413}', anchorName: '{novelsh413_an}'               },
                05: {href: 'sh4novelRoom_4', name: '{novelsh414}', anchorName: '{novelsh414_an}'               },
                06: {href: 'sh4novelRoom_5', name: '{novelsh415}', anchorName: '{novelsh415_an}'               },
                07: {href: 'sh4novelRoom_6', name: '{novelsh416}', anchorName: '{novelsh416_an}'               },
                08: {href: 'sh4novelDown'  , name: '{novelsh42}' , anchorName: '{novelsh42_anch}', header: true},
                09: {href: 'sh4novelDown_1', name: '{novelsh421}', anchorName: '{novelsh421_an}'               },
                10: {href: 'sh4novelDown_2', name: '{novelsh422}', anchorName: '{novelsh422_an}'               },
                11: {href: 'sh4novelDown_3', name: '{novelsh423}', anchorName: '{novelsh423_an}'               },
                12: {href: 'sh4novelDown_4', name: '{novelsh424}', anchorName: '{novelsh424_an}'               },
                13: {href: 'sh4novelDown_5', name: '{novelsh425}', anchorName: '{novelsh425_an}'               },
                14: {href: 'sh4novelDown_6', name: '{novelsh426}', anchorName: '{novelsh426_an}'               },
                15: {href: 'sh4novel21'    , name: '{novelsh43}' , anchorName: '{novelsh43_anch}', header: true},
                16: {href: 'sh4novel21_1'  , name: '{novelsh431}', anchorName: '{novelsh431_an}'               },
                17: {href: 'sh4novel21_2'  , name: '{novelsh432}', anchorName: '{novelsh432_an}'               },
                18: {href: 'sh4novel21_3'  , name: '{novelsh433}', anchorName: '{novelsh433_an}'               }
              }
            }
          }
        },
        07:
        {
          path: 'fangallery',
          nav : 'fangalleryNav',
          cnav: 'fangalleryNavClosed',
          name: '{fangallery}',
          mapName: '{fangallery_map}',
          anchorName: '{fangallery_anchor}',
          cont: 'fangalleryContent',
          gallery: true,
          childs:
          {
            01:
            {
              href: 'fangalleryCosplay',
              path: 'fangalleryCosplay',
              name: '{cosplay}',
              childs:
              {
                00: {href: '', name: '', separ: '{person}'},
                01: {href: 'fangalleryCosplayLisa'   , name: '{cosplaylisa}'                     },
                02: {href: 'fangalleryCosplayHizer'  , name: '{cosplayhizer}', separ: '{monster}'},
                03: {href: 'fangalleryCosplayPiramid', name: '{cosplaypiramid}'                  },
                04: {href: 'fangalleryCosplayNurces' , name: '{cosplaynurces}'                   },
                05: {href: 'fangalleryCosplayDoll'   , name: '{cosplaydoll}' , separ: '{other}'  },
                06: {href: 'fangalleryCosplaySH4'    , name: '{sh4_anchor}'                      },
                07: {href: 'fangalleryCosplayOther'  , name: '{other}'                           }
              }
            },
            02: {href: 'fangalleryTatu'   , name: '{tatu}'   },
            03:
            {
              href: 'fangalleryComics',
              path: 'fangalleryComics',
              name: '{comics}',
              separ: '{arts}',
              childs:
              {
                01: {href: 'fancomics_1', name: '{fancomics_1}'},
                02: {href: 'fancomics_2', name: '{fancomics_2}'},
                03: {href: 'fancomics_3', name: '{fancomics_3}'},
                04: {href: 'fancomics_4', name: '{fancomics_4}'},
                05: {href: 'fancomics_5', name: '{fancomics_5}'},
                06: {href: 'fancomics_6', name: '{fancomics_6}'},
                07: {href: 'fancomics_7', name: '{fancomics_7}'},
                08: {href: 'fancomics_8', name: '{fancomics_8}'}
              }
            },
            04:
            {
              href: 'fangalleryAcrossGame',
              path: 'fangalleryAcrossGame',
              name: '{acrossgame}',
              childs:
              {
                01: {href: 'fangalleryAcrossGamePoint', name: '{simbols}'},
                02: {href: 'fangalleryAcrossGameHumor', name: '{humor}'  },
                03: {href: 'fangalleryAcrossGameOther', name: '{other}'  }
              }
            },
            05: {href: 'fangalleryPiramid'   , name: '{piramid}'                        },
            06: {href: 'fangalleryNurces'    , name: '{nurces}'                         },
            07: {href: 'fangalleryMonster'   , name: '{fanmonster}', separ: '{other}'   },
            08: {href: 'fangalleryOther'     , name: '{other}'                          }
          }
        },
        08:
        {
          path: 'music',
          nav : 'musicNav',
          cnav: 'musicNavClosed',
          name: '{fanmusic}',
          mapName: '{fanmusic_map}',
          anchorName: '{fanmusic_anchor}',
          cont: 'musicContent',
          audio: true,
          childs:
          {
            01:
            {
              href: 'broken',
              path: 'broken',
              name: '{bn}',
              childs:
              {
                01: {href: 'brokenFan'         , name: '{bnfan}'        },
                02: {href: 'brokenBN'          , name: '{bn}'           },
                03: {href: 'brokenMelancholy'  , name: '{bnmelancholy}' },
                04: {href: 'brokenIntermission', name: '{bnintermiss}'  },
                05: {href: 'brokenSanatorium'  , name: '{bnsanatorium}' },
                06: {href: 'brokenExtremitas'  , name: '{bnextremitas}' },
                07: {href: 'brokenValut'       , name: '{bnvalut}'      },
                08: {href: 'brokenUnedited'    , name: '{bnunedited}'   },
                09: {href: 'brokenMindbreaker' , name: '{bnmindbreaker}'}
              }
            },
            02:
            {
              href: 'liminality',
              path: 'liminality',
              name: '{liminal}',
              childs:
              {
                01: {href: 'liminalityInspired', name: '{liminspired}'},
                02: {href: 'liminalityRevision', name: '{limrevision}'},
                03: {href: 'liminalityOkaeri'  , name: '{limokaeri}'}
              }
            },
            03: {href: 'underground', name: '{underground}'},
            04: {href: 'musicfromld', name: '{musicfromld}', separ: ' '},
            05:
            {
              href: 'albums',
              path: 'albums',
              name: '{albums}',
              childs:
              {
                00: {href: ''                     , name: ''                , separ: '{albauthfrust}' },
                01: {href: 'albumsAshes'          , name: '{albashes}'                                },
                02: {href: 'albumsEndless'        , name: '{albendless}'                              },
                03: {href: 'albumsEssentia'       , name: '{albessentia}'                             },
                04: {href: 'albumsLetters'        , name: '{albletters}'                              },
                05: {href: 'albumsSoiled'         , name: '{albsoiled}'                               },
                06: {href: 'albumsDying'          , name: '{albdying}'      , separ: '{albauthindust}'},
                07: {href: 'albumsOrphan'         , name: '{alborphan}'                               },
                08: {href: 'albumsRebirth'        , name: '{albrebirth}'    , separ: '{albauthother}' },
                09: {href: 'albumsImpotence'      , name: '{albimpotence}'                            },
                10: {href: 'albumsSHS'            , name: '{albshs}'                                  },
                11: {href: 'albumsLakeside'       , name: '{alblakeside}'                             },
                12: {href: 'albumsDownpourFan'    , name: '{albdownpourfan}'                          },
                13: {href: 'albumsExogenis'       , name: '{albexogenis}'                             },
                14: {href: 'albumsSurreal'        , name: '{albsurreal}'                              },
                15: {href: 'albumsDrivingThrought', name: '{albdriving}'                              },
                16: {href: 'albumsTribute'        , name: '{albtribute}'                              },
                17: {href: 'albumsIndustrial'     , name: '{albindustrial}'                           },
                18: {href: 'albumsASHTA'          , name: '{albashta}'                                },
                19: {href: 'albumsMusicInspired'  , name: '{albinspired}'                             },
                20: {href: 'albumsCult'           , name: '{albcult}'                                 },
                21: {href: 'albumsNoise'          , name: '{albnoise}'                                },
                22: {href: 'albumsDiablerie'      , name: '{albdiablerie}'                            },
                23: {href: 'albumsNightree'       , name: '{albnightree}'                             }
              }
            },
            06: {href: 'remix', name: '{remix}'}
          }
        },
        09:
        {
          path: 'video',
          nav : 'videoNav',
          cnav: 'videoNavClosed',
          name: '{fanvideo}',
          mapName: '{fanvideo_map}',
          anchorName: '{fanvideo_anchor}',
          cont: 'videoContent',
          video: true,
          childs:
          {
            01:
            {
              href: 'sh2Movie',
              path: 'sh2Movie',
              name: '{sh2movie}',
              childs:
              {
                01: {href: 'sh2MovieMain'  , name: '{info}'                 },
                02: {href: 'sh2MoviePoster', name: '{poster}', gallery: true},
                03: {href: 'sh2MovieScreen', name: '{screen}', gallery: true}
              }
            },
            02: {href: 'sh3Movie'  , name: '{sh3movie}'},
            03:
            {
              href: 'sh3Special',
              name: '{sh3spec}',
              mapName: '{sh3spec_map}',
              anchorName: '{sh3spec_map}',
              shortName: '{sh3spec}'
            }
          }
        }
      }
    },
    7: // Nowhere
    {
      nowhere: true,
      path: 'nowhere',
      name: '{main_nowhere}',
      cont:
      {
        path: '',
        nav : 'nowhereNavigationFull',
        cont: 'nowhereContent'
      },
      childs:
      {
        01:
        {
          path: 'nowhereGallery',
          nav : 'nowhereGalleryNav',
          cnav: 'nowhereGalleryNavClosed',
          name: '{gallery}',
          cont: 'nowhereGalleryContent',
          separ: '{inspiration}',
          gallery: true,
          childs:
          {
            00: {href: ''                       , name: ''           , separ: '{prototype}' },
            01: {href: 'nowhereGalleryCentralia', name: '{centralia}', separ: '{simbolsser}'},
            02: {href: 'nowhereGalleryFog'      , name: '{fog}'                             },
            03: {href: 'nowhereGalleryFan'      , name: '{fan}'                             },
            04: {href: 'nowhereGalleryEmpty'    , name: '{empty}'                           },
            05: {href: 'nowhereGalleryAmusment' , name: '{amusment}'                        }
          }
        }
      }
    }
  };
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< RazdelAvailable() -------------------------------------------------------
function RazdelAvailable(razd)
{
  var Result = true;
  
  if (razd == undefined)
    return Result;

  var nowhereAvailable = false;
  var alterAvailable = isOtherWorld();
  
  if (
      (docMenu.getElementById('menuMainButton').name == 'visited') &&
      (docMenu.getElementById('menuBaseButton').name == 'visited') &&
      (docMenu.getElementById('menuMobileButton').name == 'visited') &&
      (docMenu.getElementById('menuMoviesButton').name == 'visited') &&
      (docMenu.getElementById('menuAddButton').name == 'visited') &&
      (docMenu.getElementById('menuAnalButton').name == 'visited'))
    nowhereAvailable = true;

  if (razd.nowhere == true)  Result = Result && nowhereAvailable;
  if (razd.alter   == true)  Result = Result && alterAvailable;
  if (razd.alter   == false) Result = Result && !alterAvailable;
  if (razd.audio   == true)  Result = Result && audioAvailable;
  if (razd.video   == true)  Result = Result && videoAvailable;
  if (razd.files   == true)  Result = Result && filesAvailable;
  if (razd.gallery == true)  Result = Result && galleryAvailable;
  if (razd.article == true)  Result = Result && articleAvailable;

  return Result;
}
// RazdelAvailable() >----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< unMapRazd() -------------------------------------------------------------
function unMapRazd(aKod)
{
  var ul = document.getElementById('ul_'+aKod);

  if (ul != undefined)
    ul.parentNode.removeChild(ul);

  var a = document.getElementById('a_'+aKod);

  if (a != undefined)
  {
    if (isOtherWorld())
      a.className = 'altertreeplus'
    else a.className = 'treeplus';

    a.innerHTML = '+';

    var bKod = aKod;

    if (bKod[0] == '0')
      bKod = bKod.substring(1,bKod.length);

    a.href = "javascript:mapRazd('li_"+aKod+"','"+bKod+"',false);";
  }
}
// unMapRazd() >----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< mapRazd() ---------------------------------------------------------------
function mapRazd(aParentId, aKod, aRecurse, aParent)
{
  if (!aParent)
  {
    var aParent;

    if (aKod == 0)
      aParentId = 'root';

    aParent = document.getElementById(aParentId);
  }

  if (aParent == undefined)
    return;

  var
    ul, li, a, font;

  unMapRazd(aKod);
  ul = document.createElement('ul');

  if (isOtherWorld())
    ul.className = 'alterblock'
  else ul.className = 'block';

  ul.id = 'ul_0';
  aParent.appendChild(ul);

  if (aKod == '0')
  {
    for (i in kodRazdel)
    {
      if (!RazdelAvailable(kodRazdel[i]))
        continue;
        
      if (kodRazdel[i].href == '')
        continue;

      li = document.createElement('li');
      li.id = 'li_'+aKod+i;
      a = document.createElement('a');
      a.title = 'Раскрыть';

      if (isOtherWorld())
        a.className = 'altertreeplus'
      else a.className = 'treeplus';

      a.innerHTML = '+';
      a.href = "javascript:mapRazd('"+li.id+"','"+i+"',false);";
      li.appendChild(a);

      a = document.createElement('a');

      if (kodRazdel[i].mapName == undefined)
        a.innerHTML = kodRazdel[i].name
      else a.innerHTML = kodRazdel[i].mapName;

      a.href = "javascript:loadRazd('"+i+"', 1)";
      li.appendChild(a);
      ul.appendChild(li);

      if ((aRecurse) &&
          (aRecurse == true))
      {
        j = ''+i;
        mapRazd("'"+li.id+"'",j,true,li);
      }
    }

    if ((aRecurse) &&
        (aRecurse == true))
    {
      prepareText(document,aParent);
      alterateDocument(document);
    }
  }
  else
  {
    var
      parentRazd, firstHeader, canAdd, childsExists, bKod, aPlus,
      liClass, aPlusClass, aMapClass, numRazd;

    bKod = aKod;

    if (bKod.length < 2)
      bKod = '0'+bKod;

    ul.id = 'ul_'+bKod;

    if (isOtherWorld())
      aPlus = aParent.getElementsByClassName('altertreeplus')[0]
    else aPlus = aParent.getElementsByClassName('treeplus')[0];

    aPlus.innerHTML = '-';
    aPlus.id = 'a_'+bKod;
    aPlus.href = "javascript:unMapRazd('"+bKod+"');";

    bKod = aKod+'';
    numRazd = bKod.substring(0,1)-0;
    parentRazd = kodRazdel[numRazd];
    bKod = bKod.substring(1,bKod.length);

    if (bKod.length > 0)
    {
      var numNav = bKod.substring(0,2)-0;
      parentRazd = parentRazd.childs[numNav];
      liClass = 'li3';
      aMapClass = 'map1';
      aPlusClass = 'treeminus1';
      bKod = bKod.substring(2,bKod.length);

      if (bKod.length > 0)
      {
        var numCont = bKod.substring(0,2)-0;
        parentRazd = parentRazd.childs[numCont];
        liClass = 'li2';
        aMapClass = 'map2';
        aPlusClass = 'treeminus2';
        bKod = bKod.substring(2,bKod.length);

        if (bKod.length > 0)
        {
          var numSubCont = bKod;
          aKod = aKod.substring(0,aKod.length-bKod.length)-0;
          liClass = 'li1';
          aMapClass = 'map3';
          aPlusClass = 'treeminus3';
        }
      }
    }
    else
    {
      liClass = 'li4'
      aMapClass = 'map0';
      aPlusClass = 'treeminus0';
    }

    if (isOtherWorld())
    {
      aPlusClass = 'alter'+aPlusClass;
      aMapClass = 'alter'+aMapClass;
    }

    aPlus.className = aPlusClass;

    if (numSubCont)
      firstHeader = true
    else firstHeader = false;

    for (i in parentRazd.childs)
    {
      if (!RazdelAvailable(parentRazd.childs[i]))
        continue;
        
      if (parentRazd.childs[i].href == '')
        continue;

      if ((numSubCont) &&
          (numSubCont-0 < i-0))
      {
        if ((firstHeader == false) &&
            (parentRazd.childs[i].header) &&
            (parentRazd.childs[i].header == true))
          break;

        if (firstHeader == true)
          firstHeader = false;
      }

      bKod = aKod;

      if (i < 10)
        bKod = bKod +'0';

      bKod = bKod + '' + i;

      //<--canAdd
      if (!numSubCont)
      {
        canAdd = false;

        if (!canAdd)
        {
          if (!parentRazd.tree)
            canAdd = true;

          if (!canAdd)
            if ((parentRazd.tree) && (parentRazd.tree == true))
            {
              if ((parentRazd.childs[i].header) && (parentRazd.childs[i].header == true))
                canAdd = true
              else canAdd = !firstHeader;
            }
        }
      }
      else canAdd = !firstHeader;
      //-->canAdd

      if (canAdd)
      {
        li = document.createElement('li');
        li.id = 'li_'+bKod;
        li.className = liClass;

        if ((parentRazd.childs[i].childs) ||
            ((parentRazd.childs[i].header) &&
             (parentRazd.childs[i].header == true) &&
             (parentRazd.childs[i-0+1]) &&
              (!(parentRazd.childs[i-0+1].header) ||
                (parentRazd.childs[i-0+1].header == false))))
        {
          firstHeader = true;
          childsExists = true;
          a = document.createElement('a');
          a.title = 'Раскрыть';

          if (isOtherWorld())
            a.className = 'altertreeplus'
          else a.className = 'treeplus';

          a.innerHTML = '+';
          a.href = "javascript:mapRazd('"+li.id+"','"+bKod+"',false);";
          li.appendChild(a);
        }
        else childsExists = false;

        a = document.createElement('a');

        if (parentRazd.childs[i].mapName == undefined)
         a.innerHTML = parentRazd.childs[i].name
        else a.innerHTML = parentRazd.childs[i].mapName;

        if (childsExists == false)
          a.className = aMapClass;

        a.href = "javascript:loadRazd('"+bKod+"', 1)";
        li.appendChild(a);
        ul.appendChild(li);

        if ((childsExists == true) &&
            (aRecurse) &&
            (aRecurse == true))
          mapRazd("'"+li.id+"'",bKod,true,li);
      }
    }
  }

  if (!aRecurse||
     (aRecurse == false))
  {
    prepareText(document,aParent);
    alterateDocument(document);
  }

  return;
}
// mapRazd() >------------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< getPartFromKod() --------------------------------------------------------
//   aPart:
//     undefined - by all length aKod
//     0 - Razd
//     1 - PodRazd
//     2 - Punkt
//     3 - PodPunkt
function getPartFromKod(aKod, aPart)
{
  var
    curNum, parentRazd, aBad, aAll, i;

  aAll = false;
  aBad = false;

  if (aPart == undefined)
    aAll = true;

  curNum = aKod.substring(0,1)-0;
  parentRazd = kodRazdel[curNum];
  aKod = aKod.substring(1,aKod.length);
  i = 0;

  while ((i < 3) &&
         (aBad == false) &&
         ((aPart > 0) || (aAll == true)))
  {
    if (aKod.length > 0)
    {
      curNum = aKod.substring(0,2)-0;
      
      if (!parentRazd.childs)
      {
        aBad = true;
        break;
      }
        
      parentRazd = parentRazd.childs[curNum];
      aKod = aKod.substring(2,aKod.length);
      aPart--;
    }
    else aBad = true;

    i++;
  }

  if ((aAll == true) ||
      (aBad == false))
    return parentRazd
  else return null;
}
// getPartFromKod() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< SetCurrentKod() ---------------------------------------------------------
function SetCurrentKod(aKod)
{
  var a;
  
  if (docLeftPanel.getElementById(idCurrentKod))
    a = docLeftPanel.getElementById(idCurrentKod);
  else
  {
    a = docLeftPanel.createElement('a');
    a.id = idCurrentKod;
    a.style.display = 'none';
    docLeftPanel.body.appendChild(a);
  }
  
  a.name = aKod
}
// SetCurrentKod() >------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< GetCurrentKod() ---------------------------------------------------------
function GetCurrentKod()
{
  var aKod = '';

  if (docLeftPanel.getElementById(idCurrentKod))
    aKod = docLeftPanel.getElementById(idCurrentKod).name;

  return aKod;
}
// GetCurrentKod() >------------------------------------------------------------
// -----------------------------------------------------------------------------


// -----------------------------------------------------------------------------
// --< GetShortName() ---------------------------------------------------------
function GetShortName(aKod)
{
  var res = '';
  var aPart, bPart, i;
  var bKod, bLast;

  for(i=1;i<4;i++)
  {
    aPart = getPartFromKod(aKod,i);
    
    if (aPart)
    {
      //add tree header's name
      //<--
      if ((i == 3) && (getPartFromKod(aKod,2).tree == true) && (!aPart.header))
      { 
        bPart = aPart;
        bKod = aKod;
        bLast = bKod.substring(bKod.length-2,bKod.length);
        
        while ((bPart) && (!bPart.header))
        {
          bLast--;
          
          if (bLast < 10)
            bKod = bKod.substring(0,bKod.length-2) + '0' + bLast;
          else bKod = bKod.substring(0,bKod.length-2) + bLast;

          bPart = getPartFromKod(bKod,3);
        }
        
        if (bPart) 
        {
          if (res != '')
            res = res + ' / '

          if (bPart.shortName)
            res = res + bPart.shortName
          else
            if (bPart.anchorName)
              res = res + bPart.anchorName
            else
              if (bPart.mapName)
                res = res + bPart.mapName
              else res = res + bPart.name
        }
      }
      //-->
      
      if (res != '')
        res = res + ' / '

      if (aPart.shortName)
        res = res + aPart.shortName
      else
        if (aPart.anchorName)
          res = res + aPart.anchorName
        else
          if (aPart.mapName)
            res = res + aPart.mapName
          else res = res + aPart.name
    }
  }
  
  return res;
}
// GetShortName() >------------------------------------------------------------
// -----------------------------------------------------------------------------
