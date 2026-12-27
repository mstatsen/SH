// -----------------------------------------------------------------------------
// --< Global consts -----------------------------------------------------------
  // access consts
  var audioAvailable   = true;
  var videoAvailable   = true;
  var filesAvailable   = true;
  var galleryAvailable = true;
  var articleAvailable = true;

  // identifiers consts
  var idCurrentKod = 'currentKod';

// Global consts >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< IsMobile() --------------------------------------------------------------
function IsMobile()
{
  return false;
}
// IsMobile() >-----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< getElementsByClassName --------------------------------------------------
if (document.getElementsByClassName == undefined)
{
  document.getElementsByClassName = function(cl)
    {
      var retnode = [];
      var myclass = new RegExp('\\b'+cl+'\\b');
      var elem = this.getElementsByTagName('*');

      for (var i = 0; i < elem.length; i++)
      {
        var classes = elem[i].className;

        if (myclass.test(classes))
          retnode.push(elem[i]);
      }

      return retnode;
    }
};
// getElementsByClassName >-----------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< Global variables --------------------------------------------------------
var galleryTable;
var galleryImageCount;
var schEl = 500;
var mapGallery;
var mapPage = false;
// Global variables >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< frames ------------------------------------------------------------------
var frNav        = top.navigation;
var frCont       = top.content;
var frMenu       = top.menu;
var frLeftPanel  = top.leftPanel;
var frRightPanel = top.rightPanel;
var frEmptyLeft  = top.emptyLeft;

function frSubNav()
{
  if (frCont.frames.length>0)
    return frCont.subNav
  else return undefined;
}

function frSubCont()
{
  if (frCont.frames.length>0)
    return frCont.subCont
  else return undefined;
}
// frames >---------------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< documents ---------------------------------------------------------------
var docNav        = frNav.document;
var docCont       = frCont.document;
var docMenu       = frMenu.document;
var docLeftPanel  = frLeftPanel.document;
var docRightPanel = frRightPanel.document;
var docEmptyLeft  = frEmptyLeft.document;

function docSubNav()
{
  if (frSubNav() != undefined)
    return frSubNav().document
  else return undefined;
}

function docSubCont()
{
  if (frSubCont() != undefined)
    return frSubCont().document
  else return undefined;
}
// documents >------------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< integerDivision() -------------------------------------------------------
function integerDivision(x, y)
{
  var d=x/y;
  return (d - x%y/y)
}
// integerDivision() >----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< buttonHover() -----------------------------------------------------------
function buttonHover(img)
{
  img.src = img.src.replace('.png','h.png');
}
// buttonHover() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< buttonRestore() ---------------------------------------------------------
function buttonRestore(img)
{
  img.src = img.src.replace('h.png','.png');
}
// buttonRestore() >------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< getRootPath() -----------------------------------------------------------
function getRootPath(aDocument)
{
  if (!aDocument)
    var aDocument = document;
    
  var aLoc = aDocument.location.href;
  aLoc = aLoc.substring(aLoc.lastIndexOf('www/') + 4, aLoc.length);

  var pos = aLoc.indexOf('/');
  var res = '';
  
  while (pos != -1)
  {
    pos = aLoc.indexOf('/', pos + '/'.length);
    res += '../';
  }
  
  return res;
}
// getRootPath() >--------------------------------------------------------------
// -----------------------------------------------------------------------------