/**
 * Functionality specific to silotheme
 *
 */

 ( function( $ ) {

	/* Show/Hide effect site navigation */
	$( '.menu-toggle' ).click( function () {
		$( this ).next( '#site-navigation' ).toggleClass( 'open' );
	} );
	/* Show/Hide effect search modal */
	var KEYCODE_ESC = 27;

	$( document ).keyup( function( e ) {
		if ( e.keyCode == KEYCODE_ESC ) $( '.silo-modal-search .silo-close-search' ).click();
	} );
	$( '.menu-search,.silo-close-search' ).click( function () {
		$( '.silo-search' ).fadeToggle( 'slow' );
		$( 'body' ).toggleClass( "silo-modal-open silo-modal-search" );
		$( '.silo-search input[type="text"]' ).focus();
	} );
	/* Displays the fixed navbar based on screen position. */
	$( window ).scroll( function() {
		var scroll = $( window ).scrollTop(),
			objectPosition = $( 'body' ).offset().top;

		if ( scroll > objectPosition ) {
			$( 'body' ).addClass( 'navbar-fixed' );
		} else {
			$( 'body' ).removeClass( 'navbar-fixed' );
		}
	} );
} )( jQuery );

/*---------------------------------------------------------------------------------------------
  Scalable Videos (more info see: fitvidsjs.com)
----------------------------------------------------------------------------------------------*/
jQuery(document).ready(function(){
	jQuery('.site-main').fitVids();
});

// /* Change color and height effect site navigation */
// ( function( $ ) {

// 		if (window.matchMedia("only screen and (min-width: 992px)").matches) {
// 	/**
// 	 * Displays the fixed navbar based on screen position.
// 	 */
// 	var html          = $( 'html' ),
// 		navbar        = $( '#navbar' ),
// 		navbarOffset  = -1,
// 		toolbarOffset = $( 'body' ).is( '.admin-bar' ) ? 28 : 0;

// 	$( window ).scroll( function() {
// 		if ( navbarOffset < 0 )
// 			navbarOffset = navbar.offset().top - toolbarOffset;

// 		if ( window.scrollY >= navbarOffset )
// 			html.addClass( 'navbar-fixed' );
// 		else
// 			html.removeClass( 'navbar-fixed' );
// 	} );
// 	}

// } )( jQuery );