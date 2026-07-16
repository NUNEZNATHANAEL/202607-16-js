$(function() {
  
  // 1. スクロール時にメニューを追従させる処理
  $(window).scroll(function() {
    $("nav#floating-nav").stop().animate({
      "top": $(window).scrollTop() + 100
    }, 500);
  });

  // 2. ホバー時にドロップダウン（下スライド）を表示させる処理
  $("nav#floating-nav > ul > li").hover(
    function() {
      $(this).children("ul").stop().slideDown(150);
    },
    function() {
      $(this).children("ul").stop().slideUp(150);
    }
  );

  // 3. モーダル画像の表示処理（特定のリンクのみに限定）
  $(".modal-link").click(function() {
    // body要素の末尾にdiv#bgとdiv#photoを追加
    $("body")
      .append('<div id="bg">')
      .append('<div id="photo">');

    // それぞれ非表示にする
    $("#bg, #photo").hide();

    // #photoの中にimg要素を追加
    $("#photo").html("<img>");

    // img要素にsrc属性とalt属性を設定
    $("#photo img")
      .attr("src", $(this).attr("href"))
      .attr("alt", "Photo");

    // #bgと#photoをフェードイン
    $("#bg, #photo").fadeIn(800);

    // 背景をクリックしたときにモーダルを消す
    $("#bg").click(function() {
      $(this).fadeOut(function() {
        $(this).remove(); // #bgを削除
      });
      $("#photo").fadeOut(function() {
        $(this).remove(); // #photoを削除
      });
    });

    return false; // デフォルトのリンク動作を無効化
  });

});