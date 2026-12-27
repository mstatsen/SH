// -----------------------------------------------------------------------------
// --< alterBody() -------------------------------------------------------------
function alterBody(aDocument)
{
  if (!aDocument)
    return;

  var aCurClass = aDocument.body.className;

  if (aCurClass == aCurClass.replace('alter',''))
  {
    aDocument.body.className = 'alter' + aCurClass;
  }
}
// alterBody() >----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< deAlterBody() -----------------------------------------------------------
function deAlterBody(aDocument)
{
  if (!aDocument)
    return;
    
  aDocument.body.className = aDocument.body.className.replace('alter','');
}
// deAlterBody() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< alterClass() ------------------------------------------------------------
function alterClass(aClassName, aTagName, aDocument)
{
  if (!aDocument)
    aDocument = document;

  var els = aDocument.getElementsByTagName(aTagName);
  var bClassName = aClassName;

  if (aClassName == '')
    bClassName = aTagName;

  for (var i = 0; i < els.length; i++)
    if ((els[i].className == aClassName) ||
        (els[i].className == bClassName))
    {
      els[i].className = 'alter'+aClassName;
      
      if ((els[i].name == aClassName) ||
          (els[i].name == bClassName))
        els[i].name = 'alter'+aClassName;
    }
}
// alterClass() >---------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< deAlterClass() ----------------------------------------------------------
function deAlterClass(aClassName, aTagName, aDocument)
{
  if (!aDocument)
    aDocument = document;

  var els = aDocument.getElementsByTagName(aTagName);
  var bClassName = 'alter'+aClassName;

  for (var i = 0; i < els.length; i++)
    if (els[i].className == bClassName)
    {
      els[i].className = aClassName;

      if (els[i].name == bClassName)
        els[i].name = aClassName;
    }
}
// deAlterClass() >-------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< getViewKod() ------------------------------------------------------------
function getViewKod()
{
  viewKod = 0;
  
  if (docLeftPanel)
  {
    var viewKodElement = docLeftPanel.getElementById('viewKod');
    
    if (viewKodElement != undefined)
      viewKod = viewKodElement.width;
  };

  return viewKod;
}
// getViewKod() >---------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< isOtherWorld() ----------------------------------------------------------
function isOtherWorld()
{
  return getViewKod() == 1;
}
// isOtherWorld() >-------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< alterateDocument() ------------------------------------------------------
function alterateDocument(aDocument)
{
  if (aDocument == undefined)
    return;
    
  if (isOtherWorld())
  {
    // hSlide
    hs.wrapperClassName = 'alterwide-border';
    
    var h_wrapper = aDocument.getElementsByClassName('highslide-wrapper wide-border')[0];

    if (h_wrapper != undefined)
      h_wrapper.className = 'highslide-wrapper alterwide-border';
    
    alterClass('hs-gallery'             ,'table',aDocument);
    alterClass('wide-border'            ,'div'  ,aDocument);
    alterClass('highslide-image'        ,'img'  ,aDocument);
    alterClass('highslide-number'       ,'div'  ,aDocument);
    alterClass('highslide-wrapper'      ,'div'  ,aDocument);
    alterClass('highslide-outline'      ,'td'   ,aDocument);
    alterClass('highslide-controls'     ,'div'  ,aDocument);
    alterClass('highslide-full-expand'  ,'a'    ,aDocument);
    alterClass('highslide-active-anchor','img'  ,aDocument);

    //srednav
    alterClass('srednav'                      ,'td',aDocument);
    alterClass('sredmenu'                     ,'td',aDocument);
    alterClass('srednavback'                  ,'td',aDocument);
    alterClass('srednavchild'                 ,'td',aDocument);
    alterClass('srednavpunkt'                 ,'td',aDocument);
    alterClass('srednavmarked'                ,'td',aDocument);
    alterClass('srednavhover'                 ,'td',aDocument);
    alterClass('srednavsepar'                 ,'td',aDocument);
    alterClass('sredmenumarked'               ,'td',aDocument);
    alterClass('srednavpunkthover'            ,'td',aDocument);
    alterClass('srednavpunktsepar'            ,'td',aDocument);
    alterClass('srednavmarkedhover'           ,'td',aDocument);
    alterClass('srednavpunkthrsepar'          ,'td',aDocument);
    alterClass('srednavpunktmarked'           ,'td',aDocument);
    alterClass('srednavchildmobile'           ,'td',aDocument);
    alterClass('srednavpunktmobile'           ,'td',aDocument);
    alterClass('srednavpunktmarkedhover'      ,'td',aDocument);
    alterClass('srednavpunktmobilehover'      ,'td',aDocument);
    alterClass('srednavpunktmobilemarked'     ,'td',aDocument);
    alterClass('srednavpunktmobilemarkedhover','td',aDocument);
    alterClass('separ'                        ,'hr',aDocument);

    //blocknav
    alterClass('blocknav'                ,'td',aDocument);
    alterClass('blockhnav'               ,'td',aDocument);
    alterClass('blocknavpunkt'           ,'td',aDocument);
    alterClass('blocknavright'           ,'td',aDocument);
    alterClass('blockhnavhover'          ,'td',aDocument);
    alterClass('blockhnavmarked'         ,'td',aDocument);
    alterClass('blockhnavlegend'         ,'td',aDocument);
    alterClass('blocknavpunkthover'      ,'td',aDocument);
    alterClass('blocknavrighthover'      ,'td',aDocument);
    alterClass('blocknavpunktmarked'     ,'td',aDocument);
    alterClass('blocknavrightmarked'     ,'td',aDocument);
    alterClass('blockhnavmarkedhover'    ,'td',aDocument);
    alterClass('blocknavpunktmarkedhover','td',aDocument);
    alterClass('blocknavrightmarkedhover','td',aDocument);

    // tds
    alterClass('block'             ,'td'   ,aDocument);
    alterClass('subblock'          ,'td'   ,aDocument);
    alterClass('subblock2'         ,'td'   ,aDocument);
    alterClass('subblock50'        ,'td'   ,aDocument);
    alterClass('blockh'            ,'td'   ,aDocument);
    alterClass('blockhRus'         ,'td'   ,aDocument);
    alterClass('blockhUk'          ,'td'   ,aDocument);
    alterClass('blockhRiddle'      ,'td'   ,aDocument);
    alterClass('sred'              ,'td'   ,aDocument);
    alterClass('fixMapMenu'        ,'td'   ,aDocument);
    alterClass('expandAll'         ,'td'   ,aDocument);
    alterClass('collapseAll'       ,'td'   ,aDocument);
    alterClass('anchor'            ,'td'   ,aDocument);

    // links
    alterClass('marked'            ,'a'    ,aDocument);
    alterClass('menu'              ,'a'    ,aDocument);
    alterClass('menumarked'        ,'a'    ,aDocument);
    alterClass('tcont'             ,'a'    ,aDocument);
    alterClass('down'              ,'a'    ,aDocument);
    alterClass('download'          ,'a'    ,aDocument);
    alterClass('extern'            ,'a'    ,aDocument);
    alterClass('ahover'            ,'a'    ,aDocument);
    alterClass('menuh'             ,'a'    ,aDocument);
    alterClass('bmenu'             ,'a'    ,aDocument);
    alterClass('treeplus'          ,'a'    ,aDocument);
    alterClass('treeminus0'        ,'a'    ,aDocument);
    alterClass('treeminus1'        ,'a'    ,aDocument);
    alterClass('treeminus2'        ,'a'    ,aDocument);
    alterClass('treeminus3'        ,'a'    ,aDocument);
    alterClass('map0'              ,'a'    ,aDocument);
    alterClass('map1'              ,'a'    ,aDocument);
    alterClass('map2'              ,'a'    ,aDocument);
    alterClass('map3'              ,'a'    ,aDocument);
    alterClass('anchor'            ,'a'    ,aDocument);
    alterClass('anchor0'           ,'a'    ,aDocument);
    alterClass('anchor1'           ,'a'    ,aDocument);
    alterClass('anchor2'           ,'a'    ,aDocument);
    alterClass('anchor3'           ,'a'    ,aDocument);
    alterClass('anchor4'           ,'a'    ,aDocument);
    alterClass(''                  ,'a'    ,aDocument);

    // bottom menu
    alterClass('fixMenu'           ,'table',aDocument);
    alterClass('fixMenuVisible'    ,'table',aDocument);
    alterClass('chaptersDiv'       ,'div'  ,aDocument);
    alterClass('chaptersDivHeader' ,'div'  ,aDocument);
    //funcMenu
    alterClass('funcMenuDisabled'  ,'img'  ,aDocument);
    alterClass('funcMenu'          ,'img'  ,aDocument);
    alterClass('closer'            ,'img'  ,aDocument);
    
    // imgs
    alterClass('psg'               ,'img'  ,aDocument);
    alterClass('face'              ,'img'  ,aDocument);
    alterClass(''                  ,'img'  ,aDocument);

    //headers
    alterClass('sign'              ,'font' ,aDocument);
    alterClass('sign'              ,'td'   ,aDocument);
    alterClass('sign'              ,'tr'   ,aDocument);
    alterClass('sign'              ,'div'  ,aDocument);
    alterClass('sign2'             ,'font' ,aDocument);
    alterClass('sign2'             ,'td'   ,aDocument);
    alterClass('sign2'             ,'tr'   ,aDocument);
    alterClass('sign2'             ,'div'  ,aDocument);
    alterClass('sign25'            ,'font' ,aDocument);
    alterClass('sign25'            ,'td'   ,aDocument);
    alterClass('sign25'            ,'tr'   ,aDocument);
    alterClass('sign25'            ,'div'  ,aDocument);
    alterClass('sign3'             ,'font' ,aDocument);
    alterClass('sign3'             ,'td'   ,aDocument);
    alterClass('sign3'             ,'tr'   ,aDocument);
    alterClass('sign3'             ,'div'  ,aDocument);
    alterClass('nmn'               ,'font' ,aDocument);
    alterClass('nmn'               ,'td'   ,aDocument);
    alterClass('nmn'               ,'div'  ,aDocument);
    alterClass('note'              ,'font' ,aDocument);
    alterClass('note'              ,'td'   ,aDocument);
    alterClass('note'              ,'div'  ,aDocument);
    alterClass('imgtitle'          ,'table',aDocument);
    alterClass('imgtitle'          ,'tr'   ,aDocument);
    alterClass('imgtitle'          ,'td'   ,aDocument);
    alterClass('imgtitle'          ,'font' ,aDocument);
    alterClass('imgtitle'          ,'div'  ,aDocument);
    alterClass('dsign'             ,'font' ,aDocument);
    alterClass('dsign'             ,'td'   ,aDocument);
    alterClass('dsign'             ,'tr'   ,aDocument);
    alterClass('dsign'             ,'div'  ,aDocument);
    alterClass('separLinks'        ,'div' ,aDocument);

    //quotes
    alterClass(''                  ,'q'    ,aDocument);
    alterClass('fq'                ,'div'  ,aDocument);
    alterClass('fqs'               ,'div'  ,aDocument);
    alterClass('fqc'               ,'div'  ,aDocument);
    
    //i
    alterClass(''                  ,'i'    ,aDocument);
    alterClass('i'                 ,'font' ,aDocument);
    alterClass('i'                 ,'div'  ,aDocument);
    alterClass('i'                 ,'td'   ,aDocument);
    alterClass('i'                 ,'tr'   ,aDocument);
    alterClass('i'                 ,'table',aDocument);

    //b
    alterClass(''                  ,'b'    ,aDocument);

    //lists
    alterClass('block'             ,'ul'   ,aDocument);
    
    //other
    alterClass('mainepigraf'       ,'div'  ,aDocument);
  }
  else
  {
    // hSlide
    hs.wrapperClassName = 'wide-border';

    var h_wrapper = aDocument.getElementsByClassName('highslide-wrapper alterwide-border')[0];

    if (h_wrapper != undefined)
      h_wrapper.className = 'highslide-wrapper wide-border';

    deAlterClass('hs-gallery'             ,'table',aDocument);
    deAlterClass('wide-border'            ,'div'  ,aDocument);
    deAlterClass('highslide-image'        ,'img'  ,aDocument);
    deAlterClass('highslide-number'       ,'div'  ,aDocument);
    deAlterClass('highslide-wrapper'      ,'div'  ,aDocument);
    deAlterClass('highslide-outline'      ,'td'   ,aDocument);
    deAlterClass('highslide-controls'     ,'div'  ,aDocument);
    deAlterClass('highslide-full-expand'  ,'a'    ,aDocument);
    deAlterClass('highslide-active-anchor','img'  ,aDocument);

    deAlterClass('srednav'                      ,'td',aDocument);
    deAlterClass('sredmenu'                     ,'td',aDocument);
    deAlterClass('srednavback'                  ,'td',aDocument);
    deAlterClass('srednavchild'                 ,'td',aDocument);
    deAlterClass('srednavpunkt'                 ,'td',aDocument);
    deAlterClass('srednavmarked'                ,'td',aDocument);
    deAlterClass('srednavhover'                 ,'td',aDocument);
    deAlterClass('srednavsepar'                 ,'td',aDocument);
    deAlterClass('sredmenumarked'               ,'td',aDocument);
    deAlterClass('srednavpunkthover'            ,'td',aDocument);
    deAlterClass('srednavpunktsepar'            ,'td',aDocument);
    deAlterClass('srednavmarkedhover'           ,'td',aDocument);
    deAlterClass('srednavpunkthrsepar'          ,'td',aDocument);
    deAlterClass('srednavpunktmarked'           ,'td',aDocument);
    deAlterClass('srednavchildmobile'           ,'td',aDocument);
    deAlterClass('srednavpunktmobile'           ,'td',aDocument);
    deAlterClass('srednavpunktmarkedhover'      ,'td',aDocument);
    deAlterClass('srednavpunktmobilehover'      ,'td',aDocument);
    deAlterClass('srednavpunktmobilemarked'     ,'td',aDocument);
    deAlterClass('srednavpunktmobilemarkedhover','td',aDocument);
    deAlterClass('separ'                        ,'hr',aDocument);
    
    deAlterClass('blocknav'                ,'td',aDocument);
    deAlterClass('blockhnav'               ,'td',aDocument);
    deAlterClass('blocknavpunkt'           ,'td',aDocument);
    deAlterClass('blocknavright'           ,'td',aDocument);
    deAlterClass('blockhnavhover'          ,'td',aDocument);
    deAlterClass('blockhnavmarked'         ,'td',aDocument);
    deAlterClass('blockhnavlegend'         ,'td',aDocument);
    deAlterClass('blocknavpunkthover'      ,'td',aDocument);
    deAlterClass('blocknavrighthover'      ,'td',aDocument);
    deAlterClass('blocknavpunktmarked'     ,'td',aDocument);
    deAlterClass('blocknavrightmarked'     ,'td',aDocument);
    deAlterClass('blockhnavmarkedhover'    ,'td',aDocument);
    deAlterClass('blocknavpunktmarkedhover','td',aDocument);
    deAlterClass('blocknavrightmarkedhover','td',aDocument);

    deAlterClass('block'             ,'td'   ,aDocument);
    deAlterClass('subblock'          ,'td'   ,aDocument);
    deAlterClass('subblock2'         ,'td'   ,aDocument);
    deAlterClass('subblock50'        ,'td'   ,aDocument);
    deAlterClass('blockh'            ,'td'   ,aDocument);
    deAlterClass('blockhRus'         ,'td'   ,aDocument);
    deAlterClass('blockhUk'          ,'td'   ,aDocument);
    deAlterClass('blockhRiddle'      ,'td'   ,aDocument);
    deAlterClass('sred'              ,'td'   ,aDocument);
    deAlterClass('fixMapMenu'        ,'td'   ,aDocument);
    deAlterClass('expandAll'         ,'td'   ,aDocument);
    deAlterClass('collapseAll'       ,'td'   ,aDocument);
    deAlterClass('anchor'            ,'td'   ,aDocument);

    deAlterClass('marked'            ,'a'    ,aDocument);
    deAlterClass('menu'              ,'a'    ,aDocument);
    deAlterClass('menumarked'        ,'a'    ,aDocument);
    deAlterClass('tcont'             ,'a'    ,aDocument);
    deAlterClass('down'              ,'a'    ,aDocument);
    deAlterClass('download'          ,'a'    ,aDocument);
    deAlterClass('extern'            ,'a'    ,aDocument);
    deAlterClass('ahover'            ,'a'    ,aDocument);
    deAlterClass('menuh'             ,'a'    ,aDocument);
    deAlterClass('bmenu'             ,'a'    ,aDocument);
    deAlterClass('treeplus'          ,'a'    ,aDocument);
    deAlterClass('treeminus0'        ,'a'    ,aDocument);
    deAlterClass('treeminus1'        ,'a'    ,aDocument);
    deAlterClass('treeminus2'        ,'a'    ,aDocument);
    deAlterClass('treeminus3'        ,'a'    ,aDocument);
    deAlterClass('map0'              ,'a'    ,aDocument);
    deAlterClass('map1'              ,'a'    ,aDocument);
    deAlterClass('map2'              ,'a'    ,aDocument);
    deAlterClass('map3'              ,'a'    ,aDocument);
    deAlterClass('anchor'            ,'a'    ,aDocument);
    deAlterClass('anchor0'           ,'a'    ,aDocument);
    deAlterClass('anchor1'           ,'a'    ,aDocument);
    deAlterClass('anchor2'           ,'a'    ,aDocument);
    deAlterClass('anchor3'           ,'a'    ,aDocument);
    deAlterClass('anchor4'           ,'a'    ,aDocument);
    deAlterClass(''                  ,'a'    ,aDocument);

    deAlterClass('fixMenu'           ,'table',aDocument);
    deAlterClass('fixMenuVisible'    ,'table',aDocument);
    deAlterClass('chaptersDiv'       ,'div'  ,aDocument);
    deAlterClass('chaptersDivHeader' ,'div'  ,aDocument);
    deAlterClass('funcMenuDisabled'  ,'img'  ,aDocument);
    deAlterClass('funcMenu'          ,'img'  ,aDocument);
    deAlterClass('closer'            ,'img'  ,aDocument);

    deAlterClass('face'              ,'img'  ,aDocument);
    deAlterClass('psg'               ,'img'  ,aDocument);
    deAlterClass(''                  ,'img'  ,aDocument);

    deAlterClass('sign'              ,'font' ,aDocument);
    deAlterClass('sign'              ,'td'   ,aDocument);
    deAlterClass('sign'              ,'tr'   ,aDocument);
    deAlterClass('sign'              ,'div'  ,aDocument);
    deAlterClass('sign2'             ,'font' ,aDocument);
    deAlterClass('sign2'             ,'td'   ,aDocument);
    deAlterClass('sign2'             ,'tr'   ,aDocument);
    deAlterClass('sign2'             ,'div'  ,aDocument);
    deAlterClass('sign25'            ,'font' ,aDocument);
    deAlterClass('sign25'            ,'td'   ,aDocument);
    deAlterClass('sign25'            ,'tr'   ,aDocument);
    deAlterClass('sign25'            ,'div'  ,aDocument);
    deAlterClass('sign3'             ,'font' ,aDocument);
    deAlterClass('sign3'             ,'td'   ,aDocument);
    deAlterClass('sign3'             ,'tr'   ,aDocument);
    deAlterClass('sign3'             ,'div'  ,aDocument);
    deAlterClass('nmn'               ,'font' ,aDocument);
    deAlterClass('nmn'               ,'td'   ,aDocument);
    deAlterClass('nmn'               ,'div'  ,aDocument);
    deAlterClass('note'              ,'font' ,aDocument);
    deAlterClass('note'              ,'td'   ,aDocument);
    deAlterClass('note'              ,'div'  ,aDocument);
    deAlterClass('imgtitle'          ,'table',aDocument);
    deAlterClass('imgtitle'          ,'tr'   ,aDocument);
    deAlterClass('imgtitle'          ,'td'   ,aDocument);
    deAlterClass('imgtitle'          ,'font' ,aDocument);
    deAlterClass('imgtitle'          ,'div'  ,aDocument);
    deAlterClass('dsign'             ,'font' ,aDocument);
    deAlterClass('dsign'             ,'td'   ,aDocument);
    deAlterClass('dsign'             ,'tr'   ,aDocument);
    deAlterClass('dsign'             ,'div'  ,aDocument);
    deAlterClass('separLinks'        ,'div'  ,aDocument);

    deAlterClass(''                  ,'q'    ,aDocument);
    deAlterClass('fq'                ,'div'  ,aDocument);
    deAlterClass('fqs'               ,'div'  ,aDocument);
    deAlterClass('fqc'               ,'div'  ,aDocument);

    deAlterClass(''                  ,'i'    ,aDocument);
    deAlterClass('i'                 ,'font' ,aDocument);
    deAlterClass('i'                 ,'div'  ,aDocument);
    deAlterClass('i'                 ,'td'   ,aDocument);
    deAlterClass('i'                 ,'tr'   ,aDocument);
    deAlterClass('i'                 ,'table',aDocument);
    deAlterClass(''                  ,'b'    ,aDocument);

    deAlterClass('block'             ,'ul'   ,aDocument);
    deAlterClass('mainepigraf'       ,'div'  ,aDocument);
  }

  var faces = aDocument.getElementsByClassName('face');
  
  if (faces.length == 0)
    faces = aDocument.getElementsByClassName('alterface');
    
  if (faces.length != 0)
  {
    var face = faces[0]

    if (face)
    {
      var asrc = face.src;
      var aFaceName = asrc.substring(asrc.lastIndexOf('/') + 1, asrc.length);
      asrc = asrc.substring(0,asrc.lastIndexOf('/'));
      aFaceName = asrc.substring(asrc.lastIndexOf('/') + 1, asrc.length) + '/' + aFaceName;

      if (aFaceName.substring(0,5) != 'face/')
        aFaceName = 'face/'+aFaceName;
      
      asrc = getRootPath(aDocument)+'images/'+alterPath()+aFaceName;
      face.src = asrc;
    }
  }
}
// alterateDocument() >---------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< alterateAll() -----------------------------------------------------------
function alterateAll(aDocument)
{
  if (!aDocument)
    var aDocument = document;

  if (frSubNav() == undefined)
    alterateDocument(docCont)
  else
  {
    if (aDocument.location.href == docSubCont().location.href)
      alterateDocument(docSubNav());

    alterateDocument(docSubCont());
  }
  
  alterateDocument(docNav);
  
  if (docMenu)
  {
    //nowhere
    var aNowhereButton = docMenu.getElementById('menuNowhereButton');
    var aEmptyButton = docMenu.getElementById('menuEmptyButton');
        
    if (RazdelAvailable(kodRazdel[7]))
    {
      aEmptyButton.className = 'hide';

      if (aNowhereButton.className == 'hide')
      {
        if (aNowhereButton.getElementsByTagName('a')[0].className == 'menumarked')
          aNowhereButton.className = 'sredmenumarked'
        else aNowhereButton.className = 'sredmenu';
      }
    }
    else
    {
      aNowhereButton.className = 'hide';
      aEmptyButton.className = 'sredMenuEmpty';
    }

    alterateDocument(docMenu);
  }
}
// alterateAll() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< alterPath() -------------------------------------------------------------
function alterPath()
{
  if (isOtherWorld())
    return 'alter/'
  else return '';
}
// alterPath() >----------------------------------------------------------------
// -----------------------------------------------------------------------------
