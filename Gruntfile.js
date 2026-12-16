module.exports = function (grunt) {

    'use strict';

    grunt.initConfig({
        /**
         * Get package meta data
         */
        pkg: grunt.file.readJSON('package.json'),
        /**
         * Set project object
         */
        project: {
            theme: 'wave',
            dev: './',
            out: './out/',
        },
        /**
         * Sass (compile & minify)
         */
        sass: {
            dist: {
                options: {
                    implementation: require('sass'),
                    style: 'compressed',
                    quietDeps: true,
                    silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div', 'if-function', 'abs-percent']
                },
                files: {
                    '<%= project.out %><%= project.theme %>/src/css/styles.css': [
                        '<%= project.dev %>/build/scss/style.scss'
                    ]
                }
            }
        },
        cssmin: {
            options: {
                mergeIntoShorthands: false,
                roundingPrecision: -1
            },
            target: {
                files: {
                    '<%= project.out %><%= project.theme %>/src/css/styles.min.css': ['<%= project.out %><%= project.theme %>/src/css/styles.css']
                }
            }
        },
        uglify: {
            options: {
                sourceMap: true
            },
            my_target: {
                files: {
                    '<%= project.out %><%= project.theme %>/src/js/script.min.js': [
                        '<%= project.dev %>node_modules/jquery/dist/jquery.min.js',
                        '<%= project.dev %>build/js/jquery/patch.js',
                        '<%= project.dev %>node_modules/jquery-ui/ui/version.js',
                        '<%= project.dev %>node_modules/jquery-ui/ui/widget.js',
                        '<%= project.dev %>node_modules/bootstrap/dist/js/bootstrap.bundle.js',
                        '<%= project.dev %>build/vendor/jquery-unveil/js/jquery.unveil.js',
                        '<%= project.dev %>build/vendor/jquery-flexslider2/js/jquery.flexslider.js',
                        '<%= project.dev %>build/vendor/jquery-bootstrap-validation/js/jqBootstrapValidation.js',
                        '<%= project.dev %>build/js/main.js',
                        '<%= project.dev %>build/js/pages/compare.js',
                        '<%= project.dev %>build/js/pages/details.js',
                        '<%= project.dev %>build/js/pages/review.js',
                        '<%= project.dev %>build/js/pages/start.js'
                    ]
                }
            }
        },
        /**
         * Watch files for changes
         */
        watch: {
            configFiles: {
                files: ['Gruntfile.js', 'config/*.js'],
                options: {
                    reload: true
                }
            },
            sass: {
                files: [
                    '<%= project.dev %>build/scss/**/*.scss','<%= project.dev %>tpl/**/*.tpl'],
                tasks:
                    ['sass', 'postcss', 'cssmin'],
                options:
                    {
                        spawn: false,
                        livereload: true
                    }
            },
            js: {
                files: [
                    '<%= project.dev %>build/js/*.js',
                ],
                tasks:
                    ['uglify'],
                options:
                    {
                        spawn: false,
                        livereload: true
                    }
            }
        },
        copy: {
            fonts: {
                files: [
                    {
                        expand: true,
                        src: '*',
                        cwd: '<%= project.dev %>/build/vendor/fontawesome-free-webfonts/webfonts/',
                        dest: '<%= project.out %><%= project.theme %>/src/fonts/'
                    }
                ]
            },
            vendor: {
                files: {
                    "<%= project.out %><%= project.theme %>/src/js/libs/jquery.cookie.min.js":         "build/vendor/jquery-cookie/js/jquery.cookie.js",
                    "<%= project.out %><%= project.theme %>/src/js/libs/photoswipe.min.js":            "build/vendor/photoswipe/js/photoswipe.js",
                    "<%= project.out %><%= project.theme %>/src/js/libs/photoswipe-ui-default.min.js": "build/vendor/photoswipe/js/photoswipe-ui-default.js"
                }
            }
        }
    });

    /**
     * Load Grunt plugins
     */
    ['grunt-contrib-copy', 'grunt-contrib-cssmin', 'grunt-contrib-uglify', 'grunt-contrib-watch', 'grunt-sass']
        .forEach(grunt.loadNpmTasks);
    require('time-grunt')(grunt);

    /**
     * Autoprefix and merge identical media queries in the compiled CSS.
     * Plain postcss instead of grunt-postcss (it bundles an outdated postcss).
     * postcss-combine-media-query replaces the abandoned grunt-combine-mq.
     */
    grunt.registerTask('postcss', function () {
        var done = this.async();
        var file = grunt.config('project.out') + grunt.config('project.theme') + '/src/css/styles.css';
        require('postcss')([
            require('autoprefixer')({overrideBrowserslist: ['last 2 versions', 'ie 11']}),
            require('postcss-combine-media-query')()
        ]).process(grunt.file.read(file), {from: file, to: file}).then(function (result) {
            // dart-sass compressed output starts with a BOM that grunt.file.read strips; keep the encoding explicit.
            grunt.file.write(file, '@charset "UTF-8";' + result.css);
            done();
        }, function (err) {
            grunt.fail.warn(err);
            done(false);
        });
    });

    /**
     * Default task
     * Run `grunt` on the command line
     */
    grunt.registerTask('default', [
        'copy',
        'sass',
        'postcss',
        'cssmin',
        'uglify',
        'watch'
    ]);

    /**
     * Build task: regenerate everything in out/ once, without watching
     * Run `grunt build` (or `npm run build`) on the command line
     */
    grunt.registerTask('build', [
        'copy',
        'sass',
        'postcss',
        'cssmin',
        'uglify'
    ]);
};
