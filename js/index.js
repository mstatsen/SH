// -----------------------------------------------------------------------------
// --< SaveColorSubNav() -------------------------------------------------------
function SaveColorSubNav(id, makeVisible)
{
  if (frSubNav() == undefined)
    return;

  if (id < 0)
    return;

  var
    aHref, aTd, aName, aTdName;

  if (isOtherWorld())
    aName = 'alter'
  else aName = 'a';

  for( var i=1; i<=schEl; i++ )
  {
    aHref = docSubNav().getElementById(i);

    if (aHref)
    {
      aHref.name = aName;
      aHref.className = aName;
      aTd = aHref.parentNode;
      
      if (aTd)
      {
        aTdName = '';

        if (aTd.className == 'blocknavpunktmarked')
          aTdName = 'blocknavpunkt'
        else
          if (aTd.className == 'blocknavrightmarked')
            aTdName = 'blocknavright'
          else
            if (aTd.className == 'blockhnavmarked')
              aTdName = 'blockhnav'
            else
              if (aTd.className == 'alterblocknavpunktmarked')
                aTdName = 'alterblocknavpunkt'
              else
                if (aTd.className == 'alterblocknavrightmarked')
                  aTdName = 'alterblocknavright'
                else
                  if (aTd.className == 'alterblockhnavmarked')
                    aTdName = 'alterblockhnav';

        if (aTdName != '')
        {
          aTd.name = aTdName;
          aTd.className = aTdName;
        }
      }
    }
  }

  aHref = docSubNav().getElementById(id);

  if (!aHref)
    return;

  aName = 'marked';

  if (isOtherWorld())
    aName = 'alter' + aName;

  aHref.name = aName;
  aHref.className = aName;
  aTd = aHref.parentNode;

  if (aTd)
  {
    aTdName = '';

    if ((aTd.className == 'blocknavpunkt') ||
        (aTd.className == 'blocknavpunkthover'))
      aTdName = 'blocknavpunktmarked'
    else
      if ((aTd.className == 'blocknavright') ||
          (aTd.className == 'blocknavrighthover'))
        aTdName = 'blocknavrightmarked'
      else
        if ((aTd.className == 'blockhnav') ||
            (aTd.className == 'blockhnavhover'))
          aTdName = 'blockhnavmarked';
        else
          if ((aTd.className == 'alterblocknavpunkt') ||
              (aTd.className == 'alterblocknavpunkthover'))
             aTdName = 'alterblocknavpunktmarked'
          else
            if ((aTd.className == 'alterblocknavright') ||
                (aTd.className == 'alterblocknavrighthover'))
              aTdName = 'alterblocknavrightmarked'
            else
              if ((aTd.className == 'alterblockhnav') ||
                  (aTd.className == 'alterblockhnavhover'))
                aTdName = 'alterblockhnavmarked';

    if (aTdName != '')
    {
      aTd.name = aTdName;
      aTd.className = aTdName;
    }
  }

  if ((makeVisible) &&
      (makeVisible == true))
  {
    var fullOffset = 0;
    var parEl = docSubNav().getElementById(id).parentNode;

    while (parEl)
    {
      if ((parEl.className != '') &&
         (parEl.offsetTop))
        fullOffset += parEl.offsetTop;

      parEl = parEl.parentNode;
    }

    fullOffset -= 5;
    frSubNav().window.scrollTo(0, fullOffset);
  }
};

// SaveColorSubNav() >----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< SaveColorNav() ----------------------------------------------------------
function SaveColorNav(id)
{
  SaveColor(id,docNav)
};
// SaveColorNav() >-------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< SaveColorEx() -----------------------------------------------------------
function SaveColorEx(id, classCur, classNext)
{
  if (id < 0)
    return;
    
  for(var i=1; i<=schEl; i++)
    if (document.getElementById(i))
      document.getElementById(i).className = classCur;

  document.getElementById(id).className = classNext;
};
// SaveColorEx() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< SaveColor() -------------------------------------------------------------
function SaveColor(id, aDocument)
{
  if ((!id) || (id) < 0)
    return;
    
  if (!aDocument)
    var aDocument = document;

  var
    aHref, aTd, aName, aTdName;

  if (isOtherWorld())
    aName = 'alter'
  else aName = 'a';

  for( var i=1; i<=schEl; i++ )
  {
    aHref = aDocument.getElementById(i);

    if (aHref)
    {
      aHref.name = aName;
      aHref.className = aName;
      aTd = aHref.parentNode;
      
      if (aTd)
      {
        aTdName = '';

        if (IsMobile())
        {
          if (aTd.className == 'srednavpunktmobilemarked')
            aTdName = 'srednavpunktmobile'
          else
            if (aTd.className == 'altersrednavpunktmobilemarked')
              aTdName = 'altersrednavpunktmobile'
        }
        else
        {
          aTdName = 'srednavpunkt';
          
          if (isOtherWorld())
            aTdName = 'alter' + aTdName;
        }

        if (aTdName != '')
        {
          aTd.name = aTdName;
          aTd.className = aTdName;
        }
      }
    }
  };
  
  aHref = aDocument.getElementById(id);
  
  if (!aHref)
    return;
    
  aName = 'marked';

  if (isOtherWorld())
    aName = 'alter' + aName;
    
  aHref.name = aName;
  aHref.className = aName;
  aTd = aHref.parentNode;

  if (aTd)
  {
    aTdName = '';

    if (IsMobile())
    {
      if ((aTd.className == 'srednavpunktmobile') ||
          (aTd.className == 'srednavpunktmobilehover'))
        aTdName = 'srednavpunktmobilemarked'
      else
        if ((aTd.className == 'altersrednavpunktmobile') ||
            (aTd.className == 'altersrednavpunktmobilehover'))
          aTdName = 'altersrednavpunktmobilemarked'
    }
    else
      aTdName = 'srednavpunktmarked';

      if (isOtherWorld())
        aTdName = 'alter' + aTdName;
            
    if (aTdName != '')
    {
      aTd.name = aTdName;
      aTd.className = aTdName;
    }
  }
};
// SaveColor() >----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< prepareMenu() -----------------------------------------------------------
function prepareMenu()
{
  prepareText(document);
  
  var hrefs = document.getElementsByTagName("a");
  var aName;
  
  aName = 'menu';
  
  if (isOtherWorld())
    aName = 'alter' + aName;

  for (var i = 0; i < hrefs.length; i++)
  {
    hrefs[i].id = i+1;
    hrefs[i].className = aName;
  }
  
  var tds = document.getElementsByTagName('td');
 
  aName = 'sredmenu';
  
  if (isOtherWorld())
    aName = 'alter'+aName;

  for (var i = 0; i < tds.length; i++)
  {
    if (tds[i].id)
    {
      tds[i].className = aName;
      tds[i].onmouseover = function ()
        {
          var a = this.getElementsByTagName('a')[0];
          a.name = a.className;
          
          if (isOtherWorld())
            a.className = 'altermenuh'
          else a.className = 'menuh';
        };
      tds[i].onmouseout  = function ()
        {
          var a = this.getElementsByTagName('a')[0];
          a.className = a.name;
          a.name = '';
        };
      tds[i].onclick  = function ()
        {
          var a = this.getElementsByTagName('a')[0];
          
          if (isOtherWorld())
            a.name = 'altermenumarked'
          else a.name = 'menumarked';
          
          var aHref = a.href;

          if (aHref.indexOf('javascript:') > -1)
            eval(aHref)
          else docCont.location.href = aHref;
        };
    }
  }
  
  document.getElementById('menuMainButton').click();
  document.getElementById('menuNowhereButton').className = 'hide';
  document.getElementById('menuEmptyButton').className = 'sredmenuempty';
}
// prepareMenu() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< SaveColorMenu() ---------------------------------------------------------
function SaveColorMenu(id)
{
  var td, aName;
  
  aName = 'menu';
  
  if (isOtherWorld())
    aName = 'alter'+aName;

  SaveColorEx(id, aName, aName+'marked');
  aName = 'sredmenu';
  
  if (isOtherWorld())
    aName = 'alter'+aName;

  for(var i=1; i<=schEl; i++)
    if (document.getElementById(i))
    {
      td = document.getElementById(i).parentNode;
      
      if (td != undefined)
        if (td.className == aName+'marked')
          td.className = aName;
    }

  if (document.getElementById(id) != undefined)
  {
    td = document.getElementById(id).parentNode;

    if (td != undefined)
    {
      aName = 'sredmenumarked';
      
      if (isOtherWorld())
        aName = 'alter'+aName;

      td.className = aName;
    }
  }
};
// SaveColorMenu() >------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< loadRazd() --------------------------------------------------------------
function loadRazd(aKod, aDeep)
{
  SetCurrentKod(aKod);
  
  var
    numRazd, i, aDeepPath, numNav, numCont, numSubCont, aNav, aCont, navUrl,
    contUrl, subContUrl, aPath, aSubPath;
    
  if (aDeep == undefined)
    var aDeep = 1;

  aDeepPath = '';
  
  for(i=0; i<aDeep; i++)
    aDeepPath = aDeepPath + '../';
    
  //<--Default
  numNav = 0;
  numCont = 0;
  numSubCont = 0;
  //-->
  
  numRazd = aKod.substring(0,1)-0;
  aKod = aKod.substring(1,aKod.length);

  if (aKod.length > 0)
  {
    numNav = aKod.substring(0,2)-0;
    
    if (numNav == 0)
      aNav = kodRazdel[numRazd][numNav]
    else aNav = kodRazdel[numRazd].childs[numNav];
    
    aKod = aKod.substring(2,aKod.length);

    if (aKod.length > 0)
    {
      numCont = aKod.substring(0,2)-0;
      
      if (numCont == 0)
        aCont = aNav[numCont]
      else aCont = aNav.childs[numCont];
      
      aKod = aKod.substring(2,aKod.length);
      
      if (aKod.length > 0)
      {
        numSubCont = aKod.substring(0,aKod.length)-0
        aSubPath = aCont.path;
      };
    }
    else aCont = aNav.cont; // 00
  }
  else
  {
    aNav = kodRazdel[numRazd].cont; // 00
    aCont = aNav.cont;
  }
  
  if (aDeep == -2)
    aPath = ''
  else
  {
    aPath = kodRazdel[numRazd].path;
    
    if ((aPath != '') &&
        (aPath.lastIndexOf('/')+1 != aPath.length))
      aPath = aPath + '/';

    if (aNav.path != undefined)
      aPath = aPath + aNav.path;

    if ((aPath != '') &&
        (aPath.lastIndexOf('/')+1 != aPath.length))
      aPath = aPath + '/';
  }

  navUrl = aDeepPath + aPath + aNav.nav + '.html';
  
  if (numCont == 0)
    contUrl = aDeepPath + aPath + aCont
  else contUrl = aDeepPath + aPath + aCont.href;
  
  contUrl = contUrl + '.html';
  
  if (numSubCont != 0)
  {
    aDeepPath = '../';
    
    if ((aSubPath != '') &&
        (aSubPath.lastIndexOf('/')+1 != aSubPath.length))
      aSubPath = aSubPath + '/';
      
    subContUrl = aPath + aSubPath + aCont.childs[numSubCont].href+'.html';
  }
  else subContUrl = '';
  
  if(aDeep == -1)
  {
    navUrl = navUrl.substring(navUrl.lastIndexOf('/')+1,navUrl.length);
    contUrl = contUrl.substring(contUrl.lastIndexOf('/')+1,contUrl.length);
  }
  
  loadRazdEx(numRazd, navUrl, contUrl, subContUrl);
}
// loadRazd() >-----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< loadRazdEx() ------------------------------------------------------------
function loadRazdEx(numRazd, navUrl, contUrl, subContUrl)
{
  docNav.location.href  = navUrl;
  docCont.location.href = contUrl;

  if (numRazd != 0)
  {
    frMenu.SaveColorMenu(numRazd);
    
    var td = docMenu.getElementById(numRazd).parentNode;
    
    if (td != undefined)
      td.name = 'visited';
  }

  saveSubContUrl(subContUrl);
}
// loadRazdEx() >---------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< saveSubContUrl() --------------------------------------------------------
function saveSubContUrl(subContUrl)
{
  if ((!subContUrl) || (subContUrl == ''))
    return;
    
  if (docLeftPanel.getElementById('subContUrl'))
    docLeftPanel.getElementById('subContUrl').href = subContUrl
  else
  {
    var a = docLeftPanel.createElement('a');
    a.id = 'subContUrl';
    a.href = subContUrl;
    a.style.display = 'none';
    docLeftPanel.body.appendChild(a);
  }
}
// saveSubContUrl() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< loadSubCont() -----------------------------------------------------------
function loadSubCont(contUrl)
{
  var path = docSubNav().location.href;
  path = path.substring(0,path.lastIndexOf('/')+1) + contUrl;
  docSubCont().location.href = contUrl;
}
// loadSubCont() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< createChapterItem() -----------------------------------------------------
function createChapterItem()
{
  var a = document.createElement('a');
  
  if (isOtherWorld())
    a.className = 'alterbmenu'
  else a.className = 'bmenu';
  
  return a;
}
// createChapterItem() >--------------------------------------------------------
// -----------------------------------------------------------------------------

// --< createCloseButton() -----------------------------------------------------
// -----------------------------------------------------------------------------
function createCloseButton(aDocument, aForElement)
{
  if (!aDocument)
    var aDocument = document;

  var btClose = aDocument.createElement('img');
  
  var aClass = 'closer';

  if (isOtherWorld())
    aClass = 'alter'+aClass;
  
  btClose.className = aClass;
  btClose.src = getRootPath(aDocument) + 'images/'+alterPath()+'bpanel/close.png';
  btClose.alt = 'Закрыть';
  btClose.onmouseout = function (){buttonRestore(this)};
  btClose.onmouseover = function (){buttonHover(this)};
  btClose.onclick = function (event)
    {
      aDocument.getElementById(aForElement).className = 'chaptersDivHide';

      var aClass = 'fixMenu';
      
      if (isOtherWorld())
        aClass = 'alter'+aClass;
        
      aDocument.getElementById('fixMenuBody').className = aClass;
    };

  return btClose;
}
// createCloseButton() >--------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< addChaptersDiv() --------------------------------------------------------
function addChaptersDiv(aDocument)
{
  var
    divHtml, divBody, divHeader, divFooter, items, a, aName, br, itemInner,
    aOK, aAnchorTr, topItems, maxWidth, inTr;

  if (!aDocument)
    var aDocument = document;
    
  inTr = true;
  items = aDocument.getElementsByClassName('blockh');
  if (items.length < 2) items = aDocument.getElementsByClassName('blockhRus');
  if (items.length < 2) items = aDocument.getElementsByClassName('blockhUk');
  if (items.length < 2) items = aDocument.getElementsByClassName('alterblockh');
  if (items.length < 2) items = aDocument.getElementsByClassName('alterblockhRus');
  if (items.length < 2) items = aDocument.getElementsByClassName('alterblockhUk');

  if (items.length < 2)
    inTr = false;
    
  if (items.length < 2) items = aDocument.getElementsByClassName('nmn');
  if (items.length < 2) items = aDocument.getElementsByClassName('sign');
  if (items.length < 2) items = aDocument.getElementsByClassName('sign2');
  if (items.length < 2) items = aDocument.getElementsByClassName('alternmn');
  if (items.length < 2) items = aDocument.getElementsByClassName('altersign');
  if (items.length < 2) items = aDocument.getElementsByClassName('altersign2');
  if (items.length < 2) return;
  
  if (inTr == true)
    topItems = aDocument.getElementsByTagName('tr');

  maxWidth = 0;
  divBody = aDocument.createElement('div');
  divBody.className = 'chaptersDivBody';
  
  for (i = 0; i < items.length; i++) 
  {
    aName = 'named_link_nmn_'+i;
    a = createChapterItem();
    a.href = '#'+aName;
    itemInner = items[i].innerHTML;
    
    while (itemInner.indexOf('<hr>') > -1) itemInner = itemInner.replace('<hr>','');
    while (itemInner.indexOf('<br>') > -1) itemInner = itemInner.replace('<br>',' ');

    if (itemInner.lastIndexOf(':') == itemInner.length-1)
      itemInner = itemInner.substring(0,itemInner.lastIndexOf(':'));

    if (itemInner.length > 36)
    {
      a.title = itemInner;
      itemInner = itemInner.substring(0,36)+'...';
    }
    else itemInner = itemInner.substring(0,36);
    
    a.innerHTML = '<font class = f3>&nbsp;&nbsp;'+itemInner+'&nbsp;&nbsp;</font>';
    a.onclick = function (event)
      {
        var aTrId = this.href.substring(this.href.indexOf('#')+1,this.href.length)
        var aTrs = aDocument.getElementsByTagName('tr');
        var aOk = -1;
        var fixMenuClass = 'fixMenu';
        
        if (isOtherWorld())
          fixMenuClass = 'alter'+fixMenuClass;
        
        for (k = 0; k < aTrs.length; k++)
          if (aOk == -1)
          {
            if (aTrs[k].id == aTrId)
              aOk = k
          }
          else
            if ((aTrs[k].getElementsByTagName('td').length > 0) &&
                (aTrs[k].getElementsByTagName('td')[0].className.indexOf('blockh') > -1))
               break;

        aDocument.location.href = this.href;
        aDocument.getElementById('chaptersDiv').className = 'chaptersDivHide';
        aDocument.getElementById('fixMenuBody').className = fixMenuClass;
      };

    if ((itemInner.length*8+30) > maxWidth)
      maxWidth = itemInner.length*8+30;

    aOK = false;
    
    if (inTr == true)
    {
      aAnchorTr = -1;

      for (j = 0; j < topItems.length; j++)
        if ((j > 0) &&
            (topItems[j].getElementsByTagName('td').length > 0) &&
            (topItems[j].getElementsByTagName('td')[0] == items[i]) &&
            (aAnchorTr != -1))
        {
          topItems[aAnchorTr].id = aName;
          aOK = true;
          break;
        }
        else
          if ((topItems[j].getElementsByTagName('td').length > 0) &&
              (topItems[j].getElementsByTagName('td')[0].getElementsByTagName('a').length > 0) &&
              (topItems[j].getElementsByTagName('td')[0].getElementsByTagName('a')[0].className.indexOf('anchor')>-1))
            aAnchorTr = j;
    }

    if (!aOK)
      items[i].id = aName;
      
    divBody.appendChild(a);

    if (i != items.length)
      divBody.appendChild(aDocument.createElement('br'));
  }
  
  divHtml = aDocument.createElement('div');
  divHtml.id = 'chaptersDiv';
  divHtml.className = 'chaptersDivHide';
  
  if (items.length > 22)
    divHtml.style.height = 23 * 18 + 34;
  else divHtml.style.height = items.length * 18 + 34;
  
  if (maxWidth > 350)
    divBody.style.width = 350
  else divBody.style.width = maxWidth;

  divHeader = aDocument.createElement('div');
  
  if (isOtherWorld())
    divHeader.className = 'alterchaptersDivHeader'
  else divHeader.className = 'chaptersDivHeader';
  
  divHeader.appendChild(createCloseButton(aDocument,'chaptersDiv'));
  divHtml.appendChild(divHeader);
  divHtml.appendChild(divBody);
  aDocument.body.appendChild(divHtml);
}
// addChaptersDiv() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< addLinksDiv() --------------------------------------------------------
function addLinksDiv()
{
  var
    links, link, i, divHtml, divBody, divHeader, divFooter, items, a, aName,
    br, itemInner, aDeep, aOK, maxWidth, aCurrentKod, aPartOfCurrentKod,
    aParentKod, needSepar, separDiv, stringCount;

  aCurrentKod = GetCurrentKod();
  aPartOfCurrentKod = getPartFromKod(aCurrentKod);
  links = aPartOfCurrentKod.links;
  
  if ((!links) ||
      (links.length == 0))
  {
    if (aCurrentKod.length > 3)
    {
      aParentKod = aCurrentKod.substring(0,aCurrentKod.length-2);
      links = getPartFromKod(aParentKod).links;

      if ((!links) ||
          (links.length == 0))
      {
        if (aParentKod.length > 3)
          links = getPartFromKod(aParentKod.substring(0,aParentKod.length-2)).links;

        if ((!links) ||
            (links.length == 0))
          return;
      }
    }
    else return;
  }
  
  var aDocument = document;

  maxWidth = 0;
  divBody = aDocument.createElement('div');
  divBody.className = 'chaptersDivBody';

  if ((aCurrentKod.length > 5) ||
      ((aCurrentKod.length == 5) && aPartOfCurrentKod.def))
      aDeep = 3
  else
    if (aCurrentKod.length > 3)
      aDeep = 2
    else aDeep = 1;

  stringCount = links.length;

  for (i = 0; i < links.length; i++)
  {
    link = links[i];
    needSepar = false;

    if ((i==0) || (links[i].substring(0,3) != links[i-1].substring(0,3)))
      needSepar = true

    if (needSepar == true)
    {
      separDiv = aDocument.createElement('div');
      separDiv.innerHTML = prepareString(GetShortName(link.substring(0,3)));
      
      if (isOtherWorld())
        separDiv.className = 'alterseparLinks'
      else separDiv.className = 'separLinks';
      
      divBody.appendChild(separDiv);
      stringCount++;
      stringCount++;
    }

    a = createChapterItem();
    a.href = "javascript:loadRazd('"+link+"',"+aDeep+")";
    itemInner = GetShortName(link);
    itemInner = prepareString(itemInner);
    
    while (itemInner.indexOf('<br>') > -1) itemInner = itemInner.replace('<br>',' ');
    while (itemInner.indexOf('<hr>') > -1) itemInner = itemInner.replace('<hr>',' ');
    while (itemInner.indexOf('&nbsp;') > -1) itemInner = itemInner.replace('&nbsp;','');
    while (itemInner.indexOf('&quot;') > -1) itemInner = itemInner.replace('&quot;','"');

    if (itemInner.length > 44)
    {
      a.title = itemInner;
      itemInner = itemInner.substring(0,44)+'...';
    }
    else itemInner = itemInner.substring(0,44);
    
    a.innerHTML = '<font class = f3 style = "padding-left: 12px;">&nbsp;&nbsp;'+itemInner+'&nbsp;&nbsp;</font>';
    
    if ((itemInner.length*8+30) > maxWidth)
      maxWidth = itemInner.length*8+30;
      
    divBody.appendChild(a);

    if (i != links.length)
      divBody.appendChild(aDocument.createElement('br'));
  }

  divHtml = aDocument.createElement('div');
  divHtml.id = 'linksDiv';
  divHtml.className = 'chaptersDivHide';
  
  if (stringCount > 22)
    divHtml.style.height = 23 * 18 + 34;
  else divHtml.style.height = stringCount * 18 + 34;
  
  if (maxWidth > 350)
    divBody.style.width = 350
  else divBody.style.width = maxWidth;

  divHeader = aDocument.createElement('div');

  if (isOtherWorld())
    divHeader.className = 'alterchaptersDivHeader'
  else divHeader.className = 'chaptersDivHeader';

  divHeader.appendChild(createCloseButton(aDocument,'linksDiv'));
  divHtml.appendChild(divHeader);
  divHtml.appendChild(divBody);
  aDocument.body.appendChild(divHtml);
}
// addLinksDiv() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< addMapDiv() -------------------------------------------------------------
function addMapDiv()
{
  var
    divHtml, divBody, divHeader, divFooter, items, a, br, itemInner,
    maxWidth, aDocument;

  aDocument = document;
  divBody = aDocument.createElement('div');
  
  if (isOtherWorld())
    divBody.className = 'alterhs-gallery'
  else divBody.className = 'hs-gallery';
  
  divBody.style = 'padding-bottom: 0; height: 80%;';
  maxWidth = 0;

  for (i = 0; i < mapGallery.length; i++)
  {
    a = createChapterItem();
    a.innerHTML = '<font class = f3>&nbsp;&nbsp;'+mapGallery[i].title+'&nbsp;&nbsp;</font>';
    a.href = mapGallery[i].href;
    divBody.appendChild(a);

    if (i != mapGallery.length)
      divBody.appendChild(aDocument.createElement('br'));
      
    if (((mapGallery[i].title.length+4)*7+30) > maxWidth)
      maxWidth = (mapGallery[i].title.length+4)*7+30;
  }
  
  divHtml = aDocument.createElement('div');
  divHtml.id = 'mapDiv';
  divHtml.className = 'chaptersDivHide';
  divHtml.style.height = mapGallery.length * 16 + 65;
  
  if (maxWidth > 350)
    divBody.style.width = 350
  else divBody.style.width = maxWidth;

  divHeader = aDocument.createElement('div');

  if (isOtherWorld())
    divHeader.className = 'alterchaptersDivHeader'
  else divHeader.className = 'chaptersDivHeader';

  divHeader.appendChild(createCloseButton(aDocument,'mapDiv'));
  divHtml.appendChild(divHeader);
  divHtml.appendChild(divBody);
  aDocument.body.appendChild(divHtml);
}
// addMapDiv() >----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< getPartMenuType() -------------------------------------------------------
function getPartMenuType(aMenuType, aPart)
{
  if (!aMenuType)
    return false;

  if ((!aPart) || (aPart == 0))
    return true;

  if (aMenuType == 0)
    return false;

  var res = false;
    
  if (aMenuType > 3)
  {
    aMenuType = aMenuType - 4;

    if (aPart == 4)
      res = true;
  };
  
  if (aMenuType > 1)
  {
    aMenuType = aMenuType - 2;

    if (aPart == 2)
      res = true;
  };
  
  if (aMenuType > 0)
    if (aPart == 1)
      res = true;

  return res;
}
// getPartMenuType() >----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< alterate() --------------------------------------------------------------
function alterate(aDocument, aMenuType)
{
  if (!aDocument)
    var aDocument = document;
    
  var navHref, sreds;

  navHref = docNav.location.href
  
  if (isOtherWorld())
  {
    alterBody(docNav);
    alterBody(docRightPanel);
    alterBody(docLeftPanel);
    alterBody(docEmptyLeft);
    alterBody(docMenu);

    if (frSubNav() == undefined)
      alterBody(docCont)
    else
    {
      alterBody(docSubCont());
      alterBody(docSubNav());
    }
  }
  else
  {
    deAlterBody(docNav);
    deAlterBody(docRightPanel);
    deAlterBody(docLeftPanel);
    deAlterBody(docEmptyLeft);
    deAlterBody(docMenu);
    
    if (frSubNav() == undefined)
      deAlterBody(docCont)
    else
    {
      deAlterBody(docSubCont());
      deAlterBody(docSubNav());
    }
  }
  
  if (isOtherWorld())
  {
    alterateAll(aDocument);
    
    if (getPartMenuType(aMenuType,4) == true)
    {
      setNavHovered('altersrednav');
      setNavHovered('altersrednavback');
      setNavHovered('altersrednavpunkt');
      setNavHovered('altersrednavmarked');
      setNavHovered('altersrednavpunktmarked');
      setNavHovered('altersrednavpunktmobile');
      setSubNavHovered('alterblockhnav');
      setSubNavHovered('alterblocknavpunkt');
      setSubNavHovered('alterblocknavright');
      setSubNavHovered('alterblockhnavmarked');
      setSubNavHovered('alterblocknavpunktmarked');
      setSubNavHovered('alterblocknavrightmarked');
    }
  }
  else
    if (getPartMenuType(aMenuType,4) == true)
    {
      alterateAll(aDocument);
      setNavHovered('srednav');
      setNavHovered('srednavback');
      setNavHovered('srednavpunkt');
      setNavHovered('srednavmarked');
      setNavHovered('srednavpunktmarked');
      setNavHovered('srednavpunktmobile');
      setSubNavHovered('blockhnav');
      setSubNavHovered('blocknavpunkt');
      setSubNavHovered('blocknavright');
      setSubNavHovered('blockhnavmarked');
      setSubNavHovered('blocknavpunktmarked');
      setSubNavHovered('blocknavrightmarked');
    }
    

  if (aDocument.getElementById('chaptersDiv'))
  {
    aDocument.body.removeChild(aDocument.getElementById('chaptersDiv'));
    addChaptersDiv(aDocument);
  }
  
  if (aDocument.getElementById('mapDiv'))
  {
    aDocument.body.removeChild(aDocument.getElementById('mapDiv'));
    addMapDiv(aDocument);
  }
  
  if (aDocument.getElementById('linksDiv'))
  {
    aDocument.body.removeChild(aDocument.getElementById('linksDiv'));
    addLinksDiv(aDocument);
  }
}
// alterate() >-----------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< changeView() ------------------------------------------------------------
function changeView(aDocument)
{
  if (!frLeftPanel)
    return;
  
  if (!aDocument)
    var aDocument = document;
    
  var viewKodElement;

  if (docLeftPanel.getElementById('viewKod'))
  {
    viewKodElement = docLeftPanel.getElementById('viewKod');

    if (viewKodElement.width == 1)
      viewKodElement.width = 0
    else viewKodElement.width = 1;
  }
  else
  {
    viewKodElement = docLeftPanel.createElement('font');
    viewKodElement.id = 'viewKod';
    viewKodElement.style.display = 'none';
    viewKodElement.width = 1;
    docLeftPanel.body.appendChild(viewKodElement);
  }

  if (aDocument.getElementById('bottomFixMenu'))
  {
    var bImg = aDocument.getElementById('bottomFixMenu').getElementsByTagName('img');
  
    for(var i=0; i<bImg.length; i++)
    {
      var img = bImg[i];
      var asrc = img.src;
      var aImgName = asrc.substring(asrc.lastIndexOf('/') + 1, asrc.length);
      asrc = asrc.substring(0,asrc.lastIndexOf('/'));
      aImgName = asrc.substring(asrc.lastIndexOf('/') + 1, asrc.length) + '/' + aImgName;
      asrc = getRootPath(aDocument)+'images/'+alterPath()+aImgName;
      img.src = asrc;
    }
  }
}
// changeView() >---------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< createFuncMenu() --------------------------------------------------------
function createFuncMenu(aMenuType, aDocument)
{
  if (!getPartMenuType(aMenuType,0))
    return;

  if (!aDocument)
    var aDocument = document;
    
  upTable = aDocument.createElement('table');
  upTable.id = 'bottomFixMenu';
  upTable.style.height = 0;
  aDocument.body.appendChild(upTable);
  
  var
    table, tr, td, tableIn, upTable, a, img, div, bPanelDir;

  bPanelDir = getRootPath(aDocument) + 'images/'+alterPath()+'bpanel/';
  table = aDocument.createElement('table');
  table.className = 'fixMenu';
  table.id = 'fixMenuBody';
  tr = aDocument.createElement('tr');
  tr.style = 'vertical-align: middle';

  //------------------------------------------------------------------------------
  //-- Наверх
  img = aDocument.createElement('img');
  img.alt = 'Наверх';
  img.src = bPanelDir+'up.png';
  img.onmouseout = function (){buttonRestore(this)};
  img.onmouseover = function (){buttonHover(this)};
  img.className = 'funcMenu';
  img.style.height = '16px';
  img.style.align = 'left';
  a = aDocument.createElement('a');
  a.className = 'menu';
  a.href = 'javascript:window.scrollTo(0, 0);';
  a.appendChild(img);
  a.title = ' Наверх';
  td = aDocument.createElement('td');
  td.appendChild(a);
  tr.appendChild(td);

  //-- Изменить вид
  //-- -------------------------------------------------------------------------
  img = aDocument.createElement('img');
  img.style.height = '16px';
  img.style.align = 'left';
  img.style.cursor = 'pointer';
  img.className = 'funcMenu';
  a = aDocument.createElement('font');
  img.src = bPanelDir+'view.png'

  if (isOtherWorld())
  {
    a.title = 'Реальный портал';
    img.alt = 'Реальный портал';
  }
  else
  {
    a.title = 'Альтернативный портал';
    img.alt = 'Альтернативный портал';
  }

  img.onmouseout = function (){buttonRestore(this)};
  img.onmouseover = function (){buttonHover(this)};
  a.className = 'menu';
  a.onclick = function (event)
    {
      changeView(aDocument);

      if (isOtherWorld())
        this.title = 'Реальный портал'
      else this.title = 'Альтернативный портал';

      alterate(aDocument,aMenuType);
    };
  a.style.margin = '0 0 0 0';
  a.appendChild(img);
  td = aDocument.createElement('td');
  td.appendChild(a);
  tr.appendChild(td);
  //-- -------------------------------------------------------------------------
  
  td = aDocument.createElement('td');
  var div = aDocument.createElement('div');
  div.style.width = '16px';
  td.appendChild(div);
  tr.appendChild(td);

  //-- Оглавление
  //-- -------------------------------------------------------------------------
  addChaptersDiv(aDocument);
  img = aDocument.createElement('img');
  img.alt = 'Оглавление';
  img.style.height = '16px';
  a = aDocument.createElement('font');

  if (getPartMenuType(aMenuType,1) == true)
  {
    if (aDocument.getElementById('chaptersDiv'))
    {
      a.className = 'menu';
      a.style.cursor = 'pointer';
      a.onclick = function (event)
        {
          if (aDocument.getElementById('mapDiv'))
              aDocument.getElementById('mapDiv').className = 'chaptersDivHide';

          if (aDocument.getElementById('linksDiv'))
              aDocument.getElementById('linksDiv').className = 'chaptersDivHide';

          var
            chaptersDiv, fixMenuBody;
            
          chaptersDiv = aDocument.getElementById('chaptersDiv');
          fixMenuBody = aDocument.getElementById('fixMenuBody');
              
          if (chaptersDiv.className == 'chaptersDivHide')
          {
            if (isOtherWorld())
            {
              chaptersDiv.className = 'alterchaptersDiv';
              fixMenuBody.className = 'alterfixMenuVisible';
            }
            else
            {
              chaptersDiv.className = 'chaptersDiv';
              fixMenuBody.className = 'fixMenuVisible';
            }
          }
          else
          {
            chaptersDiv.className = 'chaptersDivHide';
            
            if (isOtherWorld())
              fixMenuBody.className = 'alterfixMenu';
            else fixMenuBody.className = 'fixMenu';
          }
        };
      img.className = 'funcMenu';
      img.src = bPanelDir+'content.png';
      img.onmouseout = function (){buttonRestore(this)};
      img.onmouseover = function (){buttonHover(this)};
    }
    else
    {
      a.className = 'menuDisabled';
      img.className = 'funcMenuDisabled';
      img.src = bPanelDir+'contentd.png';
    }
  }
  else
  {
    a.className = 'menuDisabled';
    img.className = 'funcMenuDisabled';
    img.src = bPanelDir+'contentd.png';
  }

  a.title = 'Оглавление';
  a.appendChild(img);
  td = aDocument.createElement('td');
  td.appendChild(a);
  tr.appendChild(td);
  //-- -------------------------------------------------------------------------
  
  //-- Ссылки
  //-- -------------------------------------------------------------------------

  addLinksDiv();
  img = aDocument.createElement('img');
  img.alt = 'Ссылки';
  img.style.height = '16px';
  a = aDocument.createElement('font');

  if (getPartMenuType(aMenuType,1) == true)
  {
    if (aDocument.getElementById('linksDiv'))
    {
      a.className = 'menu';
      a.style.cursor = 'pointer';
      a.onclick = function (event)
        {
          if (aDocument.getElementById('mapDiv'))
              aDocument.getElementById('mapDiv').className = 'chaptersDivHide';

          if (aDocument.getElementById('chaptersDiv'))
              aDocument.getElementById('chaptersDiv').className = 'chaptersDivHide';

          var
            linksDiv, fixMenuBody;

          linksDiv = aDocument.getElementById('linksDiv');
          fixMenuBody = aDocument.getElementById('fixMenuBody');
          
          if (linksDiv.className == 'chaptersDivHide')
          {
            if (isOtherWorld())
            {
              linksDiv.className = 'alterchaptersDiv';
              fixMenuBody.className = 'alterfixMenuVisible';
            }
            else
            {
              linksDiv.className = 'chaptersDiv';
              fixMenuBody.className = 'fixMenuVisible';
            }
          }
          else
          {
            linksDiv.className = 'chaptersDivHide';

            if (isOtherWorld())
              fixMenuBody.className = 'alterfixMenu';
            else fixMenuBody.className = 'fixMenu';
          }
        };
      img.className = 'funcMenu';
      img.src = bPanelDir+'links.png';
      img.onmouseout = function (){buttonRestore(this)};
      img.onmouseover = function (){buttonHover(this)};
    }
    else
    {
      a.className = 'menuDisabled';
      img.className = 'funcMenuDisabled';
      img.src = bPanelDir+'linksd.png';
    }
  }
  else
  {
    a.className = 'menuDisabled';
    img.className = 'funcMenuDisabled';
    img.src = bPanelDir+'linksd.png';
  }

  a.title = 'Ссылки';
  a.appendChild(img);
  td = aDocument.createElement('td');
  td.appendChild(a);
  tr.appendChild(td);
  //-- -------------------------------------------------------------------------

  //-- Карта
  //-- -------------------------------------------------------------------------
  img = aDocument.createElement('img');
  img.alt = 'Карта';
  img.style.height = '16px';
  img.style.align = 'left';
  img.className = 'funcMenu';
    
  if (getPartMenuType(aMenuType,2) == true)
  {
    a = aDocument.createElement('a');
    a.className = 'menu';
    img.src = bPanelDir+'map.png';
    img.className = 'funcMenu';
    img.onmouseout = function (){buttonRestore(this)};
    img.onmouseover = function (){buttonHover(this)};
    
    if ((!mapGallery) || (mapGallery.length == 0))
    {
      var loc = aDocument.location.href;
      a.href = 'images/'+ loc.substring(loc.lastIndexOf('/') + 1, loc.length).replace('.html','.jpg');
    }
    else
    {
      addMapDiv();
      
      if (aDocument.getElementById('mapDiv'))
      {
        a.className = 'menu';
        a.style.cursor = 'pointer';
        a.onclick = function (event)
          {
            if (aDocument.getElementById('chaptersDiv'))
              aDocument.getElementById('chaptersDiv').className = 'chaptersDivHide';

            if (aDocument.getElementById('linksDiv'))
              aDocument.getElementById('linksDiv').className = 'chaptersDivHide';
              
            var
              mapDiv, fixMenuBody;
            
            mapDiv = aDocument.getElementById('mapDiv');
            fixMenuBody = aDocument.getElementById('fixMenuBody');
              
            if (mapDiv.className == 'chaptersDivHide')
            {
              if (isOtherWorld())
              {
                mapDiv.className = 'alterchaptersDiv';
                fixMenuBody.className = 'alterfixMenuVisible';
              }
              else
              {
                mapDiv.className = 'chaptersDiv';
                fixMenuBody.className = 'fixMenuVisible';
              }
            }
            else
            {
              mapDiv.className = 'chaptersDivHide';
              
              if (isOtherWorld())
                fixMenuBody.className = 'alterfixMenu';
              else fixMenuBody.className = 'fixMenu';
            }
          };
      }
      else
      {
        a.className = 'menuDisabled';
        img.className = 'funcMenuDisabled';
        img.src = bPanelDir+'mapd.png';
      }
    }
  }
  else
  {
    img.src = bPanelDir+'mapd.png';
    a = aDocument.createElement('font');
    img.className = 'funcMenuDisabled';
    a.className = 'menuDisabled';
  }

  a.title = 'Карта';
  a.appendChild(img);
  td = aDocument.createElement('td');
  td.appendChild(a);
  tr.appendChild(td);
  //-- -------------------------------------------------------------------------
  
  td = aDocument.createElement('td');
  td.innerHTML = '&nbsp;';
  td.id = 'printMe';
  td.style.width = '100%';
  tr.appendChild(td);

  var disabledNavigation = true;

  //-- Навигация по подпунктам
  //-- -------------------------------------------------------------------------
  if (getPartMenuType(aMenuType,1) == true)
  {
    if (frSubNav() != undefined)
    {
      var
        firstId, lastId, first, last, allLinks, curLinks,
        curLink, curId, prevId, prev, nextId, next;
      
      allLinks = docSubNav().getElementsByTagName('a') // first Element with Tag 'a' created by HSlide

      if (allLinks)
      {
        curLinks = docSubNav().getElementsByClassName('marked');
        
        if (curLinks.length == 0)
          curLinks = docSubNav().getElementsByClassName('altermarked')
        
        firstId = allLinks[1].id;
        first = docSubNav().getElementById(firstId);
        
        lastId = allLinks[allLinks.length-1].id;
        last = docSubNav().getElementById(lastId);
      };
      
      disabledNavigation = false;
      
      if ((curLinks) && (curLinks.length > 0))
      {
        curLink = curLinks[0];
        curId   = curLink.id;
        prevId  = '-1';
        nextId  = '-1';

        for(var i=1; i<allLinks.length; i++)
        {
          if (allLinks[i].id == curId)
          {
            if ((i > 1))
            {
              if ((allLinks[i-1].href != '') && (allLinks[i-1].id != ''))
                prevId = allLinks[i-1].id;
             }
              
            if ((i < allLinks.length-1) && (allLinks[i+1].href != '') && (allLinks[i+1].id != ''))
              nextId = allLinks[i+1].id;

            break;
          }
        }

        prev = docSubNav().getElementById(prevId);
        next = docSubNav().getElementById(nextId);

        //-- Первый
        img = aDocument.createElement('img');

        if ((first) && (firstId != curId))
        {
          a = aDocument.createElement('a');
          a.className = 'menu';
          a.href = first.href;
          a.onclick = function (event)
            {
              var aHref = docSubNav().getElementById(firstId);
              SetCurrentKod(aHref.parentNode.parentNode.id);
              SaveColorSubNav(firstId,true);
            };
          img.className = 'funcMenu';
          img.src = bPanelDir+'first.png';
          img.onmouseout = function (){buttonRestore(this)};
          img.onmouseover = function (){buttonHover(this)};
        }
        else
        {
          a = aDocument.createElement('font');
          a.className = 'menuDisabled';
          img.className = 'funcMenuDisabled';
          img.src = bPanelDir+'firstd.png';
        };

        img.style.height = '16px';
        img.alt = '<<';
        a.title = 'Первый пункт';
        a.appendChild(img);
        td = aDocument.createElement('td');
        td.appendChild(a);
        tr.appendChild(td);

        //-- Предыдущий
        img = aDocument.createElement('img');

        if (prev)
        {
          a = aDocument.createElement('a');
          a.className = 'menu';
          a.href = prev.href;
          a.onclick = function (event)
            {
              var aHref = docSubNav().getElementById(prevId);
              SetCurrentKod(aHref.parentNode.parentNode.id);
              SaveColorSubNav(prevId,true);
            };

          img.className = 'funcMenu';
          img.src = bPanelDir+'prev.png';
          img.onmouseout = function (){buttonRestore(this)};
          img.onmouseover = function (){buttonHover(this)};
        }
        else
        {
          a = aDocument.createElement('font');
          a.className = 'menuDisabled';
          img.className = 'funcMenuDisabled';
          img.src = bPanelDir+'prevd.png';
        };
        
        img.style.height = '16px';
        img.alt = '<';
        a.title = 'Назад';
        a.appendChild(img);
        td = aDocument.createElement('td');
        td.appendChild(a);
        tr.appendChild(td);

        //-- Следующий
        img = aDocument.createElement('img');

        if (next)
        {
          a = aDocument.createElement('a');
          a.className = 'menu';
          a.href = next.href;
          a.onclick = function (event)
            {
              var aHref = docSubNav().getElementById(nextId);
              SetCurrentKod(aHref.parentNode.parentNode.id);
              SaveColorSubNav(nextId,true);
            };
          img.className = 'funcMenu';
          img.src = bPanelDir+'next.png';
          img.onmouseout = function (){buttonRestore(this)};
          img.onmouseover = function (){buttonHover(this)};
        }
        else
        {
          a = aDocument.createElement('font');
          a.className = 'menuDisabled';
          img.className = 'funcMenuDisabled';
          img.src = bPanelDir+'nextd.png';
        };
        
        img.style.height = '16px';
        img.alt = '>';
        a.title = 'Дальше';
        a.appendChild(img);
        td = aDocument.createElement('td');
        td.appendChild(a);
        tr.appendChild(td);

        //-- Последний
        img = aDocument.createElement('img');

        if ((last) && (lastId != curId))
        {
          a = aDocument.createElement('a');
          a.className = 'menu';
          a.href = last.href;
          a.onclick = function (event)
            {
              var aHref = docSubNav().getElementById(nextId);
              SetCurrentKod(aHref.parentNode.parentNode.id);
              SaveColorSubNav(lastId,true);
            };
          img.className = 'funcMenu';
          img.src = bPanelDir+'last.png';
          img.onmouseout = function (){buttonRestore(this)};
          img.onmouseover = function (){buttonHover(this)};
        }
        else
        {
          a = aDocument.createElement('font');
          a.className = 'menuDisabled';
          img.className = 'funcMenuDisabled';
          img.src = bPanelDir+'lastd.png';
        };

        img.style.height = '16px';
        img.alt = '>>';
        a.title = 'Последний пункт';
        a.appendChild(img);
        td = aDocument.createElement('td');
        td.appendChild(a);
        tr.appendChild(td);
      }
      else disabledNavigation = true;
    };
  };
  
  if (disabledNavigation == true)
  {
    img = aDocument.createElement('img');
    img.className = 'funcMenuDisabled';
    img.src = bPanelDir+'firstd.png';
    img.style.height = '16px';
    img.alt = '<<';
    a = aDocument.createElement('font');
    a.className = 'menuDisabled';
    a.title = 'Первый пункт';
    a.appendChild(img);
    td = aDocument.createElement('td');
    td.appendChild(a);
    tr.appendChild(td);

    img = aDocument.createElement('img');
    img.className = 'funcMenuDisabled';
    img.src = bPanelDir+'prevd.png';
    img.style.height = '16px';
    img.alt = '<';
    a = aDocument.createElement('font');
    a.className = 'menuDisabled';
    a.title = 'Назад';
    a.appendChild(img);
    td = aDocument.createElement('td');
    td.appendChild(a);
    tr.appendChild(td);
    
    img = aDocument.createElement('img');


    if (!first)
    {
      img.className = 'funcMenuDisabled';
      img.src = bPanelDir+'nextd.png';
      a = aDocument.createElement('font');
      a.className = 'menuDisabled';
    }
    else
    {
      img.className = 'funcMenu';
      img.src = bPanelDir+'next.png';
      img.onmouseout = function (){buttonRestore(this)};
      img.onmouseover = function (){buttonHover(this)};
      a = aDocument.createElement('a');
      a.className = 'menu';
      a.href = first.href;
      a.onclick = function (event)
        {
          SaveColorSubNav(firstId,true);
        };
    }

    img.alt = '>';
    img.style.height = '16px';
    a.title = 'Дальше';
    a.appendChild(img);
    td = aDocument.createElement('td');
    td.appendChild(a);
    tr.appendChild(td);
    
    img = aDocument.createElement('img');

    if (!last)
    {
      img.className = 'funcMenuDisabled';
      img.src = bPanelDir+'lastd.png';
      a = aDocument.createElement('font');
      a.className = 'menuDisabled';
    }
    else
    {
      img.className = 'funcMenu';
      img.src = bPanelDir+'last.png';
      img.onmouseout = function (){buttonRestore(this)};
      img.onmouseover = function (){buttonHover(this)};
      a = aDocument.createElement('a');
      a.className = 'menu';
      a.href = last.href;
      a.onclick = function (event)
        {
          SaveColorSubNav(lastId,true);
        };
    }

    img.style.height = '16px';
    img.alt = '>>';
    a.title = 'Последний пункт';
    a.appendChild(img);
    td = aDocument.createElement('td');
    td.appendChild(a);
    tr.appendChild(td);
  }
  //-- -------------------------------------------------------------------------
  
  //------------------------------------------------------------------------------
  tableIn = aDocument.createElement('table');
  tableIn.appendChild(tr);
  tableIn.className = 'sred';
  tr = aDocument.createElement('tr');
  td = aDocument.createElement('td');
  td.appendChild(tableIn);
  tr.appendChild(td);
  table.appendChild(tr)
  td = aDocument.createElement('td');
  td.appendChild(table);
  tr = aDocument.createElement('tr');
  tr.appendChild(td);
  upTable.appendChild(tr);
}
// createFuncMenu() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< setSubNavHovered() ------------------------------------------------------
function setSubNavHovered(aClassName)
{
  if (frSubNav() == undefined)
    return;

  if (docSubNav().location.href != document.location.href)
    return;

  var
    sreds, a, i;
  
  sreds = docSubNav().getElementsByClassName(aClassName);

  for (i = 0; i < sreds.length; i++)
    if (sreds[i].getElementsByTagName('a').length != 0)
    {
      if (isOtherWorld())
        sreds[i].name = 'alter'+aClassName
      else sreds[i].name = aClassName;

      a = sreds[i].getElementsByTagName('a')[0];

      if (!a.id)
      {
        if ((aClassName == 'blockhnav') ||
            (aClassName == 'alterblockhnav'))
          a.id = 201+i
        else
          if ((aClassName == 'blocknavright') ||
              (aClassName == 'alterblocknavright'))
            a.id = 301+i
          else a.id = 1+i;

        a.onclick = function(event)
        {
          SetCurrentKod(this.parentNode.parentNode.id);
          SaveColorSubNav(this.id);
        };
      }
      
      sreds[i].onclick = function(event)
      {
        var a = this.getElementsByTagName('a')[0];
        SaveColorSubNav(a.id);
        a.name = a.className;
        docSubCont().location.href = a.href;
        SetCurrentKod(this.parentNode.id);
      };
    
      sreds[i].onmouseover = function(event)
        {
          this.className = this.className+'hover';

          var a = this.getElementsByTagName('a')[0];
          a.name = a.className;

          if (isOtherWorld())
            a.className = 'alterahover';
          else a.className = 'ahover';
        };
      sreds[i].onmouseout = function(event)
        {
          var a = this.getElementsByTagName('a')[0];
          a.className = a.name;
          this.className = this.name;

          if (this.className.replace('marked','') != this.className)
          {
            if (isOtherWorld())
              a.className = 'altermarked'
            else a.className = 'marked';
          }
        };
    };
}
// -----------------------------------------------------------------------------
// setSubNavHovered() >---------------------------------------------------------

// -----------------------------------------------------------------------------
// --< setNavHovered() ---------------------------------------------------------
function setNavHovered(tdClassName)
{
  var sreds = docNav.getElementsByClassName(tdClassName);
  
  for (var i = 0; i < sreds.length; i++)
  {
    if (sreds[i].getElementsByTagName('a').length > 0)
    {
      if ((tdClassName == 'srednavpunkt') ||
          (tdClassName == 'srednavpunktmobile') ||
          (tdClassName == 'altersrednavpunkt') ||
          (tdClassName == 'altersrednavpunktmobile'))
      {
        var a = sreds[i].getElementsByTagName('a')[0];
        
        if (!a.id)
        {
          a.target = 'content';
          a.id = 1+i;
          a.onclick = function(event)
            {
              SetCurrentKod(this.parentNode.parentNode.id);
              SaveColorNav(this.id);
            };
        }
        else sreds[i].name = '';

        if ((!sreds[i].name) || (sreds[i].name == '') || IsMobile())
          sreds[i].name = sreds[i].className;
      }
      else sreds[i].name = sreds[i].className;

      sreds[i].onmouseover = function(event)
        {
          this.className = this.className+'hover';

          var a = this.getElementsByTagName('a')[0];
          a.name = a.className;
          
          if (isOtherWorld())
            a.className = 'alterahover';
          else a.className = 'ahover';
        };
      sreds[i].onmouseout = function(event)
        {
          var a = this.getElementsByTagName('a')[0];
          a.className = a.name;
          this.className = this.name;

          if (this.className.replace('marked','') != this.className)
          {
            if (isOtherWorld())
              a.className = 'altermarked'
            else a.className = 'marked';
          }
        };
      sreds[i].onclick = function(event)
        {
          var aA = this.getElementsByTagName('a')[0];
          var aHref = aA.href;

          if ((this.className != 'srednavpunkt') &&
              (this.className != 'srednavpunkthover') &&
              (this.className != 'srednavpunktmarked') &&
              (this.className != 'srednavpunktmarkedhover') &&
              (this.className != 'srednavpunktmobile') &&
              (this.className != 'srednavpunktmobilemarked') &&
              (this.className != 'srednavpunktmobilehover') &&
              (this.className != 'srednavpunktmobilemarkedhover') &&
              (this.className != 'altersrednavpunkt') &&
              (this.className != 'altersrednavpunkthover') &&
              (this.className != 'altersrednavpunktmarked') &&
              (this.className != 'altersrednavpunktmarkedhover') &&
              (this.className != 'altersrednavpunktmobile') &&
              (this.className != 'altersrednavpunktmobilemarked') &&
              (this.className != 'altersrednavpunktmobilehover') &&
              (this.className != 'altersrednavpunktmobilemarkedhover'))
          {
            if (aHref.indexOf('javascript:') > -1)
              eval(aHref)
            else docNav.location.href = aHref;
          }
          else
          {
            if (aA.className.replace('marked','') == aA.className)
              SaveColorNav(aA.id)

            docCont.location.href = aHref
            SetCurrentKod(this.parentNode.id);
          };
        };
    };
  };
};
// setNavHovered() >------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< prepareSubNavigation() --------------------------------------------------
function prepareSubNavigation()
{
  if (frSubNav() == undefined)
    return;
    
  var
    aMainTable, aTable, aTr, aTd, aA, aHr, aDocument, aKod, aRazdNum, aNavNum,
    aContNum, aCont, aIndex, aPunktIndex, isHeader, legendBlockKod, aLastHeader,
    aPunktShowCount, aItemTable;

  var const_psg_item_ex = 128;
  var const_psg_item    = 64;
  var const_psg_letter  = 32;
  var const_psg_eho     = 16;
  var const_psg_secret  = 8;
  var const_psg_explan  = 4;
  var const_psg_save    = 2;
  var const_psg_alter   = 1;
  
  aDocument = docSubNav();

  if (aDocument.body.innerHTML.indexOf('{{subnav:') == -1)
    return;

  aKod = aDocument.body.innerHTML.substring(aDocument.body.innerHTML.indexOf('{{'),aDocument.body.innerHTML.indexOf('}}')+2);
  aDocument.body.innerHTML = aDocument.body.innerHTML.replace(aKod,'');
  aKod = aKod.replace('{{subnav:','').replace('}}','');
  aRazdNum = aKod.substring(0,1)-0;
  aNavNum = aKod.substring(1,3)-0;
  aContNum = aKod.substring(3,aKod.length)-0;

  if ((aRazdNum==0) || (aNavNum==0) || (aContNum==0))
    return;
    
  aCont = kodRazdel[aRazdNum].childs[aNavNum].childs[aContNum];
  
  if (!aCont) return;
  if (!aCont.childs) return;

  aMainTable = aDocument.createElement('table');
  aMainTable.className = 'blocknav';
  aDocument.body.appendChild(aMainTable);
  aIndex = 1;
  aPunktIndex = 0;
  aLastHeader = 200;
  aPunktShowCount = 0;
  
  for (var i in aCont.childs)
  {
    if (RazdelAvailable(aCont.childs[i]) == false)
      continue;

    aPunktShowCount++;

    // end of prev block and start block with header
    if ((aCont.childs[i].header) &&
        (aCont.childs[i].header == true))
    {
      isHeader = 1;
      aPunktIndex = 0;
      aLastHeader++;
      
      if (aIndex > 1)
      {
        aTr = aDocument.createElement('tr');
        aTr.className = 'blockfnav';
        aMainTable.appendChild(aTr);
      }
      
      aTable = aMainTable;
    }
    else
    {
      isHeader = 0;
      aPunktIndex++;
      
      // start current block
      if (aPunktIndex == 1)
      {
        aTr = aDocument.createElement('tr');
        aMainTable.appendChild(aTr);
        aTd = aDocument.createElement('td');
        aTd.className = 'blocknav';
        aTr.appendChild(aTd);
        aTable = aDocument.createElement('table');
        aTd.appendChild(aTable);
      }
    }

    aTr = aDocument.createElement('tr');
    i = ''+i;
    
    if (i.length < 2)
      i = '0'+i;
    
    aTr.id = aKod + i;
    i = i-0;
    aTable.appendChild(aTr);
    aTd = aDocument.createElement('td');

    if (isHeader == 1)
      aTd.className = 'blockhnav'
    else
    {
      if ((aCont.childs[i].right) &&
          (aCont.childs[i].right == 1))
        aTd.className = 'blocknavright'
      else aTd.className = 'blocknavpunkt';

      if (aLastHeader > 200)
        aTd.id = aLastHeader;
    }

    aTr.appendChild(aTd);
    
    if (aCont.childs[i].name == '')
      var aA = aDocument.createElement('font');
    else
    {
      var aA = aDocument.createElement('a');
      aA.href = aCont.childs[i].href+'.html';
      aA.innerHTML = aCont.childs[i].name;
    }
    aTd.appendChild(aA);
    aIndex++;
    
    if (aCont.childs[i].separ)
    {
      aTr = aDocument.createElement('tr');
      aTr.className = 'blockfnav'
      aTd = aDocument.createElement('td');
      
      if (aCont.childs[i].name != '')
        aTd.className = 'srednavpunkthrsepar'
      else aTd.className = 'srednavpunktsepar';

      aTd.innerHTML = prepareString(aCont.childs[i].separ).toUpperCase();
      aHr = aDocument.createElement('hr');
      aHr.className = 'separ';
      aTd.appendChild(aHr);
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
    }
  }

  aTr = aDocument.createElement('tr');
  aTr.className = 'footer';
  aMainTable.appendChild(aTr);
  
  if (aCont.legend)
  {
    legendBlockKod = aCont.legend;
    aTd = aDocument.createElement('td');
    aTd.className = 'blockhnavlegend';
    aTd.innerHTML = '{legend}';
    aTd.style.cursor = 'default';
    aTr = aDocument.createElement('tr');
    aTr.appendChild(aTd);
    aMainTable.appendChild(aTr);
    aTable = aDocument.createElement('table');
    aTable.className = 'f42';
    aTd = aDocument.createElement('td');
    aTd.className = 'blocknav';
    aTd.appendChild(aTable);
    aTr = aDocument.createElement('tr');
    aTr.appendChild(aTd);
    aMainTable.appendChild(aTr);
    aPunktShowCount++;
    
    if (legendBlockKod >= const_psg_item)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_item';
      aTd.innerHTML = '{psg_item}';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
      
      if (legendBlockKod >= const_psg_item_ex)
      {
        aTd = aDocument.createElement('td');
        aTd.className = 'psg_weapon';
        aTd.style = 'width:50%;';
        aTd.innerHTML = '{psg_weapon}';
        aTr = aDocument.createElement('tr');
        aTr.appendChild(aTd);
        aItemTable = aDocument.createElement('table');
        aItemTable.style = 'border-spacing: 0';
        aItemTable.appendChild(aTr);

        aTd = aDocument.createElement('td');
        aTd.style = 'width:50%';
        aTd.className = 'psg_health';
        aTd.innerHTML = '{psg_health}';
        aTr.appendChild(aTd);
        aItemTable.appendChild(aTr);

        aTd = aDocument.createElement('td');
        aTd.appendChild(aItemTable);
        aTr = aDocument.createElement('tr');
        aTr.appendChild(aTd);
        aTable.appendChild(aTr);
        
        legendBlockKod = legendBlockKod - const_psg_item_ex;
      }

      legendBlockKod = legendBlockKod - const_psg_item;
    }

    if (legendBlockKod >= const_psg_letter)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_letter';
      aTd.innerHTML = '{psg_letter}';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
      legendBlockKod = legendBlockKod - const_psg_letter;
    }

    if (legendBlockKod >= const_psg_eho)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_eho';
      aTd.innerHTML = '{psg_eho}';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
      legendBlockKod = legendBlockKod - const_psg_eho;
    }

    if (legendBlockKod >= const_psg_secret)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_secret';
      aTd.innerHTML = '{psg_secret}';
      aTd.style = 'padding: 2px; text-align: center';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
      legendBlockKod = legendBlockKod - const_psg_secret;
    }

    if (legendBlockKod >= const_psg_explan)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_explan';
      aTd.innerHTML = '{psg_explan}';
      aTd.style = 'padding: 2px; text-align: center';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
      legendBlockKod = legendBlockKod - const_psg_explan;
    }

    if (legendBlockKod >= const_psg_save)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_save';
      aTd.innerHTML = '{psg_save}';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
      legendBlockKod = legendBlockKod - const_psg_save;
    }

    if (legendBlockKod >= const_psg_alter)
    {
      aTd = aDocument.createElement('td');
      aTd.className = 'psg_alter';
      aTd.innerHTML = '{psg_alter}';
      aTd.style = 'padding: 2px; text-align: center';
      aTr = aDocument.createElement('tr');
      aTr.appendChild(aTd);
      aTable.appendChild(aTr);
    }
  }
  
  prepareText(aDocument);
  setSubNavHovered('blockhnav');
  setSubNavHovered('blocknavpunkt');
  setSubNavHovered('blocknavright');
  setSubNavHovered('blockhnavmarked');
  setSubNavHovered('blocknavpunktmarked');
  setSubNavHovered('blocknavrightmarked');
  setSubNavHovered('alterblockhnav');
  setSubNavHovered('alterblocknavpunkt');
  setSubNavHovered('alterblocknavright');
  setSubNavHovered('alterblockhnavmarked');
  setSubNavHovered('alterblocknavpunktmarked');
  setSubNavHovered('alterblocknavrightmarked');
  
  if (aCont.def)
    loadSubCont(aCont.def+'.html')
  else
  {
    loadSubCont(aCont.childs[1].href+'.html')
    SetCurrentKod(GetCurrentKod() + '01');

    var hrefs = aDocument.getElementsByTagName('a');
    var aColorId = 0;

    for(i=0;hrefs.length-1;i++)
      if (aCont.childs[1].href+'.html' == hrefs[i].href.substring(hrefs[i].href.lastIndexOf('/')+1,hrefs[i].href.length))
      {
        aColorId = hrefs[i].id;
        break;
      }

    SaveColorSubNav(aColorId);
  }
  
  var navigations = aDocument.getElementsByClassName('navigationHide');

  if (navigations.length > 0)
    navigations[0].className = '';
    
  if (docLeftPanel.getElementById('subContUrl'))
  {
    var aFileName = docLeftPanel.getElementById('subContUrl').href;

    docLeftPanel.body.removeChild(docLeftPanel.getElementById('subContUrl'));
    var aReturn = 1;

    if (docSubCont().location.href != aFileName)
    {
      docSubCont().location.href = aFileName;
      aReturn = 0;
    }

    var idsColor = docSubNav().getElementsByTagName("a");
    aFileName = aFileName.substring(aFileName.lastIndexOf('/') + 1, aFileName.length);
    
    for (i = 0; i < idsColor.length; i++)
    {
      if (idsColor[i].href.substring(idsColor[i].href.lastIndexOf('/') + 1, idsColor[i].href.length) == aFileName)
        SaveColorSubNav(idsColor[i].id,true);
    }

    prepareAnchors(docSubCont());
    prepareExterns(docSubCont());

    if (aReturn == 1)
      return;
  };

  var idsColor = docNav.getElementsByTagName("a");

  for (i = 0; i < idsColor.length-1; i++)
    if (idsColor[i].href == parent.document.location.href)
      SaveColorNav(idsColor[i].id);

  if (aPunktShowCount < 2)
  {
    var aTables = aDocument.getElementsByTagName('table');
    
    for (var i = 0; i < aTables.length; i++)
      if (aTables[i].className == 'blocknav')
      {
        aTables[i].className = 'hide';
        break;
      }
  }
}
// prepareSubNavigation() >-----------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< prepareNavigation() -----------------------------------------------------
function prepareNavigation(aDocument)
{
  if (!aDocument)
    var aDocument = document;

  var
    aEnd, aNav, aBefore, aNow, aKod, aDeep, aName, aType, aShablon,
    aInnerHTML, aRazdNum, aNavNum, aFirst, aNavSepar;
    
  var
    NavigationSimpleView =
      "<tr {trclass}><td class = 'srednav'><a href = \"javascript:loadRazd('{kod}',{deep})\" > {name} </a></td></tr>";
    NavigationCloseView  =
      "<tr {trclass}><td class = 'srednavmarked'><a href = '{href}' class = 'marked' > {name} </a></td></tr>";
    NavigationOpenView  =
      "{back}"+
      "<tr {trclass}><td class = 'srednavmarked'><a href = '{href}' class = 'marked' > {name} </a></td></tr>"+
      "{childs}";
    ChildsView =
      "<tr><td class = 'srednavchild'>"+
      " <div class = 'f3'>"+
      "  <table>"+
      "   <tr>"+
      "     <td>"+
      "      {childlist}"+
      "     </td>"+
      "    </tr>"+
      "    {footer}"+
      "  </table>"+
      " </div>"+
      "</td></tr>";
    ChildView =
      "       <tr id = '{kod}'><td class = 'srednavpunkt'><a href = '{href}' > {name} </a></td></tr>"+
      "       {separ}";
    ChildViewSeparOnly = "       {separ}";

  aInnerHTML = aDocument.body.innerHTML;
  aFirst = 1;

  if (aInnerHTML.indexOf('{{razd:') > -1)
  {
    aBefore = aInnerHTML.substring(aInnerHTML.indexOf('{{razd:'),aInnerHTML.indexOf('}}')+2);
    aNow = aBefore.substring(7,aBefore.length-2);
    aRazdNum = aNow.substring(0,1);
    aNow = aNow.substring(2,aNow.length);
    aDeep = aNow.substring(0,1);
    aNow = aNow.substring(1,aNow.length);
    aNavNum = 0;
    
    if (aNow.length > 0)
    {
      aNavNum = aNow.substring(1,3)-0;
      aType = aNow.substring(3,4);
    };

    aShablon = '';
    
    if (IsMobile())
    {
      if (aNavNum > 0)
        aShablon = '{{' + aType + ':'+aRazdNum+''+aNavNum+':'+aDeep+'}}'
      else
        for (i in kodRazdel[aRazdNum].childs)
        {
          if (i.length < 2)
            i = '0'+i;
          
          aShablon = aShablon + '{{s:'+aRazdNum+''+i+':'+aDeep+'}}';
        }
    }
    else
      for (i in kodRazdel[aRazdNum].childs)
      {
        aShablon = aShablon + '{{';

        if ((aNavNum > 0) && (i == aNavNum))
          aShablon = aShablon + aType
        else aShablon = aShablon + 's';
        
        if (i.length < 2)
          i = '0'+i;

        aShablon = aShablon + ':'+aRazdNum+''+i+':'+aDeep+'}}';
      }

    aInnerHTML = aInnerHTML.replace(aBefore,aShablon);
  }

  while (aInnerHTML.indexOf('{{') > -1)
  {
    aBefore = aInnerHTML.substring(aInnerHTML.indexOf('{{'),aInnerHTML.indexOf('}}')+2);
    aNow = aBefore.substring(2,aBefore.length-2);
    aType = aNow.substring(0,1);
    aShablon = '';

    if (aType == 's')
      aShablon = NavigationSimpleView
    else
      if (aType == 'o')
        aShablon = NavigationOpenView
      else
        if (aType == 'c')
          aShablon = NavigationCloseView;
          
    if (aShablon != '')
    {
      aNow = aNow.substring(aNow.indexOf(':')+1,aNow.length);
      aKod = aNow.substring(0,aNow.indexOf(':'));
      aNow = aNow.substring(aNow.indexOf(':')+1,aNow.length);
      aDeep = aNow.substring(0,aNow.length);
      aRazdNum = aKod.substring(0,1)-0;
      aNavNum = aKod.substring(1,aKod.length)-0;

      if (aNavNum == 0)
        aNav = kodRazdel[aRazdNum][aNavNum]
      else aNav = kodRazdel[aRazdNum].childs[aNavNum];

      aName = aNav.name;
      
      if (aNav.separ)
        aNavSepar = "<tr><td class = 'srednavsepar'>"+prepareString(aNav.separ).toUpperCase()+"</td></tr>"
      else aNavSepar = '';

      if (aFirst == 1)
      {
        aShablon =
          "<table align = 'left'>"+
          " <tr>"+
          "  <td width = '100%' class = 'tdleft'>"+
          "   <div class = 'f4'>"+
          "    <table>"+
          "     <tr><td>&nbsp;</td></tr>"+
          aNavSepar+
          aShablon;
        aFirst = 0;
      }
      else
        if (aNav.separ)
          aShablon = aNavSepar + aShablon;
          
      aShablon = aShablon.replace('{name}',aName);
      
      if (RazdelAvailable(aNav) == false)
        aShablon = aShablon.replace('{trclass}',"{trclass} style = 'display:none'");

      if (!aNav.size)
        aShablon = aShablon.replace('{trclass}','')
      else aShablon = aShablon.replace('{trclass}'," class='"+aNav.size+"'");
      
      if (aType == 's')
      {
        aShablon = aShablon.replace('{kod}',aKod);
        aShablon = aShablon.replace('{deep}',aDeep);
      }
      else
        if (aType == 'o')
        {
          if (IsMobile())
          {
            aShablon = aShablon.replace('{back}',"<tr><td class = 'srednavback'><a href = '{backhref}'> Назад </a></td></tr>");
            aShablon = aShablon.replace('{href}','javascript:loadRazd("'+aRazdNum+'",2)');
            aShablon = aShablon.replace('{backhref}','javascript:loadRazd("'+aRazdNum+'",2)');
          }
          else
          {
            aShablon = aShablon.replace('{back}','');
            aShablon = aShablon.replace('{href}',aNav.cnav+'.html');
          }
          
          if (!aNav.childs)
            aShablon = aShablon.replace('{childs}','')
          else
          {
            if (IsMobile())
              ChildView = ChildView.replace('srednavpunkt','srednavpunktmobile')
            else ChildsView = ChildsView.replace('{footer}',"<tr class = 'footer'></tr>");
            
            if (IsMobile())
              ChildsView = ChildsView.replace('srednavchild','srednavchildmobile');
              
            aShablon = aShablon.replace('{childs}',ChildsView);
            
            var
              i, j, childs, aChild, aSepars, bSepars;
            
            childs = '';
            bSepars = '';

            for (i in aNav.childs)
              if (RazdelAvailable(aNav.childs[i]) == true)
              {
                if (bSepars != '')
                {
                  childs = childs + bSepars;
                  bSepars = '';
                }

                if (aNav.childs[i].href == '')
                  aChild = ChildViewSeparOnly
                else aChild = ChildView;
                
                i = ''+i;

                if (i.length < 2)
                  i = '0'+i;
                  
                aChild = aChild.replace('{kod}',aKod+i);
                i = i-0;
                aChild = aChild.replace('{href}',aNav.childs[i].href+'.html');
                aChild = aChild.replace('{name}',aNav.childs[i].name);
                aSepars = '';
                
                if (aNav.childs[i].separ)
                {
                  if (IsMobile())
                    aSepars = "<tr><td class = 'srednavpunktmobilesepar'>"+prepareString(aNav.childs[i].separ).toUpperCase()+"</td></tr>"
                  else aSepars = "<tr><td class = 'srednavpunktsepar'>"+prepareString(aNav.childs[i].separ).toUpperCase()+"<hr class = 'separ'></td></tr>";

                  if (RazdelAvailable(aNav.childs[i-0+1]) == false)
                  {
                    bSepars = aSepars;
                    aSepars = '';
                  }
                }

                aChild = aChild.replace('{separ}',aSepars)
                childs = childs + aChild;
              }

            childs = "<table>" + childs + '</table>'
            aShablon = aShablon.replace('{childlist}',childs);
          }
        }
        else
          if (aType == 'c')
            aShablon = aShablon.replace('{href}',aNav.nav+'.html');
    }

    aInnerHTML = aInnerHTML.replace(aBefore, aShablon);

    if (aInnerHTML.indexOf('{{') == -1)
    {
      aEnd = "<tr class = 'footer'></tr></table></div></td></tr></table>";
      aInnerHTML = aInnerHTML.replace(aShablon, aShablon+aEnd);
    }
  }
  
  aDocument.body.innerHTML = aInnerHTML;
  
  var navigations = aDocument.getElementsByClassName('navigationHide');
  
  if (navigations.length > 0)
    navigations[0].className = '';

  prepareText();
  alterate(document,4);

  var
    i, idsColor, docHref;

  idsColor = docNav.getElementsByTagName("a");
  
  if (docCont)
  {
    docHref = docCont.location.href;

    if ((docHref) && (docHref != undefined))
      for (i = 0; i < idsColor.length; i++)
        if (idsColor[i].href == docHref)
          SaveColorNav(idsColor[i].id);
  }
}
// prepareNavigation() >--------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< anchorClassName() -------------------------------------------------------
function anchorClassName()
{
  var result = 'anchor'

  if (isOtherWorld())
    result = 'alter' + result;
    
  return result;
}
// anchorClassName() >----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< createAnchorA() ---------------------------------------------------------
function createAnchorA(aDocument, aId)
{
  var aA = aDocument.createElement('a');
  aA.id = aId;
  aA.className = anchorClassName();
  return aA;
}
// createAnchorA() >------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< createAnchorTr() --------------------------------------------------------
function createAnchorTr(aDocument, aCount)
{
  var aTr, aTd;
  
  aTr = aDocument.createElement('tr');
  aTd = aDocument.createElement('td');
  aTd.className = 'fr';
  aTr.appendChild(aTd);
  
  if (aCount > 0)
  {
    aTd.appendChild(createAnchorA(aDocument,1));
    
    if (aCount > 1)
    {
      aTd.appendChild(createAnchorA(aDocument,2));
      
      if (aCount > 2)
      {
        if (aCount > 3)
          aTd.appendChild(createAnchorA(aDocument,4));
          
        aTd.appendChild(createAnchorA(aDocument,3));
      }
    }
  }

  return aTr;
}
// createAnchorTr() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< addAnchorTo() --------------------------------------------------------
function addAnchorTo(aDocument, blockhClassName, anchorDeepCount)
{

}
// addAnchorTo() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< prepareAnchors() --------------------------------------------------------
function prepareAnchors(aDocument)
{
  if (!aDocument)
    var aDocument = document;

  var
    subContDoc;

  if (frSubCont() == undefined)
    subContDoc = docCont
  else subContDoc = docSubCont();
  
  var aCurrentKod = GetCurrentKod();
  var aDeep = 1;
  var anchorDeepCount = 1;
  
  if (aCurrentKod.length > 3)
  {
    aDeep = 2;
    anchorDeepCount = 2;
  }
  
  if (aCurrentKod.length > 5)
  {
    aDeep = 3;
    anchorDeepCount = 3;
    
    if ((!getPartFromKod(aCurrentKod).header) ||
        (getPartFromKod(aCurrentKod).header == false))
    {
      var lastHeader = '';
    
      for (var ch in getPartFromKod(aCurrentKod,2).childs)
      {
        if (getPartFromKod(aCurrentKod,2).childs[ch] == getPartFromKod(aCurrentKod,3))
          break;

        if (getPartFromKod(aCurrentKod,2).childs[ch].header == true)
        {
          lastHeader = ''+ch;
          break;
        }
      }

      if (lastHeader != '')
        anchorDeepCount = 4;
    }
  }

  var blockh;
  var blockhClassNames = ['blockh', 'blockhRus', 'blockhUk'];

  for (var iH=0; iH<blockhClassNames.length; iH++)
  {
    blockh = aDocument.getElementsByClassName(blockhClassNames[iH])

    if ((blockh.length == 0) &&
        isOtherWorld())
      blockh = aDocument.getElementsByClassName('alter' + blockhClassNames[iH])

    if (blockh.length == 0)
      continue;

    for (var i=0; i<blockh.length; i++)
    {
      var atr = createAnchorTr(aDocument,anchorDeepCount);
      blockh[i].parentNode.parentNode.insertBefore(atr,blockh[i].parentNode);
    }

    var anchors = aDocument.getElementsByClassName(anchorClassName());

    for (var j = 0; j < anchors.length; j++)
    {
      if (anchors[j].id == 1)
      {
        if ((j+1 < anchors.length) &&
            (anchors[j+1].id > 1))
          anchors[j].name = 'anchor1'
        else anchors[j].name = 'anchor0';

        if (anchors[j].name == 'anchor1')
        {
          var bDeep = getPartFromKod(aCurrentKod,1).deep;

          if (bDeep == undefined)
          {
            bDeep = aDeep;

            if (getPartFromKod(aCurrentKod).def != undefined)
              bDeep += 1;
          }

          anchors[j].href = "javascript:loadRazd('"+aCurrentKod.substring(0,3)+"',"+bDeep+")";
        }
        else anchors[j].href = 'javascript:window.scrollTo(0, 0);';

        if (getPartFromKod(aCurrentKod,1).anchorName == undefined)
          anchors[j].innerHTML = getPartFromKod(aCurrentKod,1).name
        else anchors[j].innerHTML = getPartFromKod(aCurrentKod,1).anchorName;
      }
      else
        if (anchors[j].id == 2)
        {
          if ((j+1 < anchors.length) && (anchors[j+1].id > 2))
            anchors[j].name = 'anchor'
          else anchors[j].name = 'anchor2';

          if (anchors[j].name == 'anchor')
          {
            var bDeep = getPartFromKod(aCurrentKod,2).deep;

            if (bDeep == undefined)
              bDeep = aDeep;

            anchors[j].href = "javascript:loadRazd('"+aCurrentKod.substring(0,5)+"',"+bDeep+")";
          }
          else anchors[j].href = 'javascript:window.scrollTo(0, 0);';

          if (getPartFromKod(aCurrentKod,2).anchorName == undefined)
            anchors[j].innerHTML = getPartFromKod(aCurrentKod,2).name
          else anchors[j].innerHTML = getPartFromKod(aCurrentKod,2).anchorName;
        }
        else
          if (anchors[j].id == 3)
          {
            anchors[j].href = 'javascript:window.scrollTo(0, 0);';
            anchors[j].name = 'anchor3';

            if (getPartFromKod(aCurrentKod,3).anchorName == undefined)
              anchors[j].innerHTML = getPartFromKod(aCurrentKod,3).name
            else anchors[j].innerHTML = getPartFromKod(aCurrentKod,3).anchorName;
          }
          else
            if (anchors[j].id == 4)
            {
              if (subContDoc.location.href != docCont.location.href)
              {
                var lastHeader = '01';

                for (var ch in getPartFromKod(aCurrentKod,2).childs)
                {
                  if (getPartFromKod(aCurrentKod,2).childs[ch] == getPartFromKod(aCurrentKod,3))
                    break;

                  if (getPartFromKod(aCurrentKod,2).childs[ch].header == true)
                    lastHeader = ''+ch;
                }

                var bDeep = getPartFromKod(aCurrentKod,3).deep;

                if (bDeep == undefined)
                  bDeep = aDeep;

                anchors[j].href = "javascript:loadRazd('"+aCurrentKod.substring(0,5)+lastHeader+"',"+bDeep+")";
              }
              else anchors[j].href = 'javascript:window.scrollTo(0, 0);';

              anchors[j].innerHTML = getPartFromKod(aCurrentKod.substring(0,5)+lastHeader,3).name;

              if (getPartFromKod(aCurrentKod.substring(0,5)+lastHeader,3).anchorName == undefined)
                anchors[j].innerHTML = getPartFromKod(aCurrentKod.substring(0,5)+lastHeader,3).name
              else anchors[j].innerHTML = getPartFromKod(aCurrentKod.substring(0,5)+lastHeader,3).anchorName;

              if ((j+1 < anchors.length) && (anchors[j+1].id == 3))
                anchors[j].name = 'anchor4'
              else anchors[j].name = 'anchor3';
            }

      anchors[j].innerHTML = prepareString(anchors[j].innerHTML);
      anchors[j].innerHTML = anchors[j].innerHTML.replace('&nbsp;','');
      anchors[j].innerHTML = anchors[j].innerHTML.replace("''",'"');
      anchors[j].innerHTML = anchors[j].innerHTML.replace("''",'"');
    }
  }

  if ((aDocument.location.href == docCont.location.href) ||
      (aDocument.location.href == subContDoc.location.href))
  {
    anchors = aDocument.getElementsByTagName("a");

    for (j = 0; j < anchors.length; j++)
      if (anchors[j].name.indexOf('anchor') > -1)
        anchors[j].className = anchors[j].name;
  }
}
// -- prepareAnchors() >--------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< prepareExterns() --------------------------------------------------------
function prepareExterns(aDocument)
{
  if (!aDocument)
    var aDocument = document;

  var ExternClassName = 'extern';
  
  if (isOtherWorld())
    ExternClassName = 'alter' + ExternClassName;

  var externs = aDocument.getElementsByClassName(ExternClassName);

  for (var j = 0; j < externs.length; j++)
    externs[j].target = '_blank';

  externs = aDocument.getElementsByClassName('externimg');

  for (var j = 0; j < externs.length; j++)
    externs[j].target = '_blank';
}
// prepareExterns() >-----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< preparePage() -----------------------------------------------------------
function preparePage(aColorId, aMenuType, aDocument)
{
  hs.graphicsDir = getRootPath(aDocument) + 'images/'+alterPath()+'box/';
  // --< Navigation
  if (aColorId == -20)
  {
    prepareNavigation();
    return;
  }
  // Navigation >--

  if (!aDocument)
  {
    // --< Gallery
    if (galleryTable)
    {
      var divGallery = document.createElement('div');
      divGallery.align = 'center';
      divGallery.appendChild(galleryTable);

      var aTable, aTr, aTd, aAnchor;
      var aGalleryCaption = 'Галерея';

      if ((document.getElementsByTagName('table').length > 0) &&
         (document.getElementsByTagName('table')[0].className == 'block'))
      {
        aTable = document.getElementsByTagName('table')[0];
        
        aTr = document.createElement('tr');
        aTr.className = 'blockf';
        aTable.appendChild(aTr);
        
        aTd = document.createElement('td');
        aTd.className = 'blockh';
        aTd.innerHTML = aGalleryCaption + ' ('+galleryImageCount+')';
        aTr = document.createElement('tr');
        aTr.appendChild(aTd);
        aTable.appendChild(aTr);

        aTd = document.createElement('td');
        aTd.className = 'block';
        aTd.appendChild(divGallery);
        aTr = document.createElement('tr');
        aTr.appendChild(aTd);
        aTable.appendChild(aTr);
        aTr = document.createElement('tr');
        aTr.className = 'footer';
        aTable.appendChild(aTr);
      }
      else
      {
        aTable = document.createElement('table');
        aTable.className = 'block';
        aGalleryCaption = prepareString(getPartFromKod(GetCurrentKod()).name);
        aTd = document.createElement('td');
        aTd.className = 'blockh';
        aTd.innerHTML = aGalleryCaption + ' ('+galleryImageCount+')';
        aTr = document.createElement('tr');
        aTr.appendChild(aTd);
        aTable.appendChild(aTr);

        aTd = document.createElement('td');
        aTd.className = 'block';
        aTd.appendChild(divGallery);
        aTr = document.createElement('tr');
        aTr.appendChild(aTd);
        aTable.appendChild(aTr);
        aTr = document.createElement('tr');
        aTr.className = 'footer';
        aTable.appendChild(aTr);
        document.body.appendChild(aTable);
      }
    }
    // Gallery >--

    if (frSubCont() == undefined)
      if (document.location.href == docCont.location.href)
      {
        var idsColor = docNav.getElementsByTagName("a");
    
        for (i = 0; i < idsColor.length; i++)
          if (idsColor[i].href == document.location.href)
            SaveColorNav(idsColor[i].id);
      };
  };

  if (!aDocument)
    var aDocument = document;
    
  if ((frSubNav() != undefined) && (docSubNav().location.href == aDocument.location.href))
    prepareSubNavigation();
  else
  {
    prepareAnchors(aDocument);

    if (mapPage == true)
      prepareText(aDocument,aDocument.getElementById('1'));

    if ((aColorId) && (aColorId > 0))
      SaveColor(aColorId);
  }

  createFuncMenu(aMenuType, aDocument);
  prepareExterns(aDocument);
  alterate(aDocument, aMenuType);
  prepareSimpleImages(aDocument)

  var aDown = aDocument.getElementsByClassName('download')
  
  for (var i = 0; i < aDown.length; i++)
  {
    if (aDown[i].getAttribute("href") && !aDown[i].getAttribute("title"))
      aDown[i].title = 'Скачать в формате '+aDown[i].href.substring(aDown[i].href.lastIndexOf('.'),aDown[i].href.length);
  }
  
}
// preparePage() >--------------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< prepareSimpleImages() ---------------------------------------------------
function prepareSimpleImages(aDocument)
{
  var slId = 0;
  var galls, img;
  
  if (isOtherWorld())
    galls = aDocument.getElementsByClassName("alterhs-gallery")
  else galls = aDocument.getElementsByClassName("hs-gallery");
  
  var findRegExp = /(.*)\.(ico|jpg|jpeg|gif|png|bmp|tif|tiff)/gi;

  if (galls.length > 0)
  {
    slId = 1;
    hs.align = 'center';
    hs.transitions = ['expand', 'crossfade'];
    hs.fadeInOut = true;
    hs.numberPosition = 'caption';
    
    if (hs.addSlideshow)
      hs.addSlideshow(
       {
	interval: 3500,
	repeat: false,
	useControls: true,
	fixedControls: 'fit',
	overlayOptions:
          {
            opacity: .85,
            position: 'bottom center',
            hideOnMouseOut: true
          }
       }
      );

    if (isOtherWorld())
    {
      hs.wrapperClassName = 'alterwide-border'
      alterClass('highslide-controls','div',aDocument);
    }
    else
    {
      hs.wrapperClassName = 'wide-border';
      deAlterClass('highslide-controls','div',aDocument);
    }
    
    for (var j = 0; j < galls.length; j++)
    {
      var hrefs = galls[j].getElementsByTagName("a");
      galls[j].id = 1000+j;

      for (var i = 0; i < hrefs.length; i++)
        if (hrefs[i].getAttribute("href"))
          if (hrefs[i].href.search(findRegExp) != -1)
          {
            hrefs[i].name = galls[j].id;
            img = hrefs[i].getElementsByTagName('img')[0];

            if (img)
              if ((!img.height) && (!img.width))
                img.height = 90;

            hrefs[i].onclick = function(event)
            {
              if (aDocument.getElementById('mapDiv'))
                aDocument.getElementById('mapDiv').className = 'hide';

              return hs.expand(this, {slideshowGroup: this.name});
            };
          }
    }
  };

  var hrefs = aDocument.getElementsByTagName("a");
  
  for (var i = 0; i < hrefs.length; i++)
    if ((!hrefs[i].onclick) &&
         hrefs[i].getAttribute("href"))
      if (hrefs[i].href.search(findRegExp) != -1)
      {
        if (slId > 0)
          hrefs[i].onclick = function (event)
          {
            return hs.expand(this, {slideshowGroup: this.href});
          }
        else
          hrefs[i].onclick = function (event)
          {
            return hs.expand(this);
          }
      }
}
// prepareSimpleImages() >------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< fastLoadGallery() -------------------------------------------------------
function fastLoadGallery(aHref, aExt, aEnd, aNotSmallPriz, aWidth, aHeight)
{
  var aImages = [];
  var aPrefix1 = '';
  var aPrefix2 = '';
  var aStart = 1;
  var aName = '';
  
  if (aHref[aHref.length-1] != '/')
    aHref = aHref + '/';
  
  if ((aEnd - aStart + 2) > 10)
    aPrefix1 = '0';

  if ((aEnd - aStart + 2) > 100)
  {
    aPrefix1 = '00';
    aPrefix2 = '0';
  }
  
  for (var i = aStart; i < aEnd+1; i++)
  {
    if (i < 10)
      aName = aPrefix1 + i
    else
      if (i < 100)
        aName = aPrefix2 + i
      else aName = i;
      
    aImages[i-1] = {href: aHref+aName+aExt}
  }
  
  loadGallery(aImages, aNotSmallPriz, aWidth, aHeight)
}
// fastLoadGallery() >----------------------------------------------------------
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// --< loadGallery() -----------------------------------------------------------
function loadGallery(aImages, aNotSmallPriz, aWidth, aHeight)
{
  if (!aImages)
    return;

  if (!aHeight)
    var aHeight = 110;
    
  var tableWidth = 450;
  var tdCount, tr, trCaption, td, tdCaption, img, a, withCaption, aImgLoc;

  if (!aWidth)
    tdCount = 4
  else
    if (aWidth < 0)
      tdCount = -aWidth
    else tdCount = integerDivision(tableWidth,aWidth);

  galleryTable = document.createElement('table');
  
  if (isOtherWorld())
    galleryTable.className = 'alterhs-gallery'
  else galleryTable.className = 'hs-gallery';

  galleryTable.style.width = tableWidth+'px';
  galleryTable.id = 'globalGallery';
  withCaption = false;
  var newTr = 0;
  var tdIndex = 0;

  var loadingDiv = document.createElement('div');
  document.body.appendChild(loadingDiv);

  if (isOtherWorld())
    loadingDiv.className = 'alterloadingDiv'
  else loadingDiv.className = 'loadingDiv';

  loadingDiv.innerHTML = '...идет загрузка галереи...<br>(0/'+aImages.length+')';
  galleryImageCount = aImages.length;

  for (var i = 0; i < aImages.length; i++)
  {
    var aCurCount = i+1;
    loadingDiv.innerHTML = '...идет загрузка галереи...<br>('+aCurCount+'/'+aImages.length+')';

    if (((tdIndex % tdCount) == 0) || (newTr == 1))
    {
      if (tr)
        galleryTable.appendChild(tr);

      if ((withCaption == true) && (trCaption))
        galleryTable.appendChild(trCaption);

      tr        = document.createElement('tr');
      trCaption = document.createElement('tr');
      withCaption = false;
      newTr = 0;
    }
    
    tdIndex = tdIndex % tdCount;

    if (aImages[i].emptyTd == '')
    {
      galleryImageCount--;
      img = document.createElement('font');
    }
    else
    {
      img = document.createElement('img');

      if ((!aNotSmallPriz) || (aNotSmallPriz == 0))
      {
        aLocImg = aImages[i].href.substring(0, aImages[i].href.lastIndexOf('/') + 1);
        img.src = aLocImg+'small/'+aImages[i].href.replace(aLocImg,'');
      }
      else img.src = aImages[i].href;

      if ((!aWidth) || (aWidth < 0))
        img.height = aHeight
      else img.width = aWidth;

      a = document.createElement('a');
      a.href = aImages[i].href;
      a.appendChild(img);
    }
    
    td = document.createElement('td');

    if (aImages[i].newTr == '')
    {
      newTr = 1;
      td.colSpan = tdCount - tdIndex;
      
      while ((tdIndex % tdCount) != 0)
        tdIndex++;

      tdIndex--;
    }
    else
      if (aImages[i].colspan)
      {
        td.colSpan = aImages[i].colspan;
        tdIndex += aImages[i].colspan - 1;
        
        if (tdIndex > tdCount)
          tdIndex = tdCount;
      }

    td.className = 'gallery';
    td.width = integerDivision(tableWidth,tdCount);
    
    if (aImages[i].emptyTd == '')
      td.appendChild(img)
    else td.appendChild(a);
      
    tr.appendChild(td);
    td = document.createElement('td');
    
    if (aImages[i].newTr == '')
      td.colSpan = tdCount - tdIndex
    else
      if (aImages[i].colspan)
        td.colSpan = aImages[i].colspan;

    td.align = 'center';
    td.className = 'imgtitle';
    
    if (aImages[i].title)
    {
      withCaption = true;
      td.innerHTML = aImages[i].title;
    }
    else td.innerHTML = '&nbsp;';
    
    trCaption.appendChild(td);
    tdIndex++;
  }
  
  galleryTable.appendChild(tr);
  
  if ((withCaption == true))
    galleryTable.appendChild(trCaption);

  var aTRs = galleryTable.getElementsByTagName('tr');
  aTRs[aTRs.length-1].height = '100%';
  
  loadingDiv.className = 'loadingDivHide';
}
// loadGallery() >--------------------------------------------------------------
// -----------------------------------------------------------------------------
