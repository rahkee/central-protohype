import './components.css'
import './App.css'

function App() {
  return (
    <div className="bg-neutral-100 strongmind-ui min-h-dvh flex flex-col font-sans">
      <div className="flex flex-col flex-1 overflow-auto">
        <nav className="sm-top-nav z-50 relative">
          <div className="branding-container">
            <a href="/">
              <img className="branding-logo-lg h-8 min-h-8 hidden lg:block" alt="logo" src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/logos/2025/sm-logo-gradient.svg" />
              <img className="branding-logo-sm h-8 min-h-8 block lg:hidden" alt="logo" src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/logos/2025/sm-icon-gradient.svg" />
            </a>
          </div>

          <div className="sm-tab-container">
            <a className="sm-tab sm-tab-selected" href="/">Home</a>
            <a className="sm-tab" href="/admin">Admin</a>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex gap-6 items-center">
              <div className="flex items-center justify-center h-10">
                <div className="sm-context-menu md:relative">
                  <button className=" notification-icon text-2xl md:text-[1.4rem] nav-icon-container flex items-center justify-center">
                    <i className="fa-light fa-gift"></i>
                  </button>
                  <div className="notification-menu sm-context-menu-overlay sm-context-menu-overlay-collapsed max-h-[80vh] md:max-h-[80vh] overflow-y-auto w-[90%] md:min-w-[400px] md:mt-2">
                    <div className="flex-1 px-4 py-2">
                      <div className="flex flex-col">
                        <div className="flex justify-between mb-4">
                          <h2 className="text-gray-700">New Features</h2>
                        </div>

                        <ul className="flex flex-col gap-3">
                          <li className="flex gap-2 items-start hover:bg-neutral-100 cursor-pointer p-2 rounded">
                            <button className="flex gap-2 items-start flex-1 !no-underline color-inherit hover:text-inherit">
                              <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px]">
                                <i className="far fa-solid fa-compass-drafting"></i>
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-medium">Jumble Jam Brain Booster</span>
                                <span className="text-gray-400 text-sm">We're thrilled to announce the launch of Jumble Jam—a new replayable and reusable word scramble game, now part of StrongMind's growing library of interactive learning tools!</span>
                                <span className="text-gray-400 text-xs mt-1">Released 2 months ago</span>
                              </div>
                            </button>
                          </li>
                          <li className="flex gap-2 items-start hover:bg-neutral-100 cursor-pointer p-2 rounded">
                            <button className="flex gap-2 items-start flex-1 !no-underline color-inherit hover:text-inherit">
                              <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px]">
                                <i className="far fa-regular fa-atom-simple"></i>
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-medium">Lexi Tools</span>
                                <span className="text-gray-400 text-sm">We're excited to introduce Lexi Tools, a powerful new set of AI-powered tools designed to make teaching and learning more dynamic, flexible, and personalized—for students, parents, and educators alike.</span>
                                <span className="text-gray-400 text-xs mt-1">Released 3 months ago</span>
                              </div>
                            </button>
                          </li>
                          <li className="flex gap-2 items-start hover:bg-neutral-100 cursor-pointer p-2 rounded">
                            <div className="flex gap-2 items-start flex-1">
                              <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px]">
                                <i className="far fa-solid fa-compass-drafting"></i>
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-medium">Updated Search and Filtering</span>
                                <span className="text-gray-400 text-sm">🚀 Course Builder just leveled up! Search by course ID and filter by subject, creator, publish status, and date to find what you need fast. (Psst… subject & publish date work on exported courses.) Go forth and build amazing things! 🛠️✨</span>
                                <span className="text-gray-400 text-xs mt-1">Released 3 months ago</span>
                              </div>
                            </div>
                          </li>
                          <li className="flex gap-2 items-start hover:bg-neutral-100 cursor-pointer p-2 rounded">
                            <button className="flex gap-2 items-start flex-1 !no-underline color-inherit hover:text-inherit">
                              <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px]">
                                <i className="far fa-regular fa-atom-simple"></i>
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-medium">Quick Log In via Text</span>
                                <span className="text-gray-400 text-sm">Introducing quick login on SMC: Users enter their phone number and receive secure login links for all associated accounts. Links expire in 15 mins, eliminating the need for username/password memorization.</span>
                                <span className="text-gray-400 text-xs mt-1">Released 4 months ago</span>
                              </div>
                            </button>
                          </li>
                          <li className="flex gap-2 items-start hover:bg-neutral-100 cursor-pointer p-2 rounded">
                            <button className="flex gap-2 items-start flex-1 !no-underline color-inherit hover:text-inherit">
                              <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px]">
                                <i className="far fa-solid fa-compass-drafting"></i>
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-medium">Word Quest Interactive</span>
                                <span className="text-gray-400 text-sm">We're thrilled to launch Word Quest, a reusable, curriculum-powered vocabulary game seamlessly integrated with Course Builder to deliver an engaging guessing experience.</span>
                                <span className="text-gray-400 text-xs mt-1">Released 4 months ago</span>
                              </div>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center h-10">
                <div className="flex space-x-6 items-center justify-center">
                  <div className="flex items-center justify-center">
                    <div className="sm-context-menu md:relative">
                      <button className="nav-icon-container notification-icon fa-envelope text-2xl md:text-[1.4rem] has-notification flex items-center justify-center">
                        <i className="fa-light fa-envelope"></i>
                      </button>
                      <div className="notification-menu sm-context-menu-overlay sm-context-menu-overlay-collapsed max-h-[80vh] md:max-h-[80vh] overflow-y-auto w-[90%] md:min-w-[480px] md:mt-2">
                        <div className="flex-1 px-4 py-2">
                          <div className="flex flex-col">
                            <div className="flex justify-between mb-4">
                              <h2 className="text-gray-700">Messages</h2>

                              <div className="flex gap-1 items-center">
                                <button className="sm-btn sm-btn-outline sm-btn-small">Mark all as read</button>
                                <div className="sm-tooltip-button-container flex group/bundle-action-tooltip justify-center m-1 relative">
                                  <a className="sm-btn sm-btn-outline" href="/messages">
                                    <i className="fa-light fa-mailbox-flag-up"></i>
                                  </a>
                                  <div className="sm-tooltip sm-tooltip-bottom tooltip-dark !hidden opacity-0 group-hover/bundle-action-tooltip:opacity-100 group-hover/bundle-action-tooltip:!flex transition duration-100">
                                    <p>Messages</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <ul className="flex flex-col gap-3">
                              <li className="flex gap-2 items-start hover:bg-gray-100 cursor-pointer p-2 rounded">
                                <div className="flex items-center justify-center text-xl aspect-square h-7 overflow-hidden rounded-lg w-7 min-w-[28px] min-h-[28px]">
                                  <i className="fa-light fa-messages"></i>
                                </div>
                                <button className="flex flex-col text-left">
                                  <span>Paul Shippy has sent you a message</span>
                                  <span className="text-gray-400 text-sm">1w</span>
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center h-10">
                    <div className="sm-context-menu md:relative">
                      <button className="nav-icon-container notification-icon fa-envelope text-2xl md:text-[1.4rem] has-notification flex items-center justify-center">
                        <i className="fa-light fa-bell"></i>
                      </button>
                      <div className="notification-menu sm-context-menu-overlay sm-context-menu-overlay-collapsed max-h-[80vh] md:max-h-[80vh] overflow-y-auto w-[90%] md:min-w-[480px] md:mt-2">
                        <div className="flex-1 px-4 py-2">
                          <div className="flex flex-col">
                            <div className="flex justify-between mb-4">
                              <h2 className="text-gray-700">Notifications</h2>

                              <div className="flex gap-1 items-center">
                                <button className="sm-btn sm-btn-outline sm-btn-small">Mark all as read</button>
                                <div className="sm-tooltip-button-container flex group/bundle-action-tooltip justify-center m-1 relative">
                                  <a className="sm-btn sm-btn-outline" href="/notifications/all">
                                    <i className="fa-light fa-bell"></i>
                                  </a>
                                  <div className="sm-tooltip sm-tooltip-bottom tooltip-dark !hidden opacity-0 group-hover/bundle-action-tooltip:opacity-100 group-hover/bundle-action-tooltip:!flex transition duration-100">
                                    <p>Notifications</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <ul className="flex flex-col gap-3">
                              <li className="flex gap-2 items-start hover:bg-gray-100 cursor-pointer p-4 rounded">
                                <div className="flex items-center justify-center text-xl aspect-square h-7 overflow-hidden rounded-lg w-7 min-w-[28px] min-h-[28px]">
                                  <i className="fa fa-globe"></i>
                                </div>
                                <button className="flex flex-col text-left">
                                  <span>Your JourneyTracker week 32-25 recap report is ready to view</span>
                                  <span className="text-gray-400 text-sm">1d</span>
                                </button>
                              </li>
                              <li className="flex gap-2 items-start hover:bg-gray-100 cursor-pointer p-4 rounded">
                                <div className="flex items-center justify-center text-xl aspect-square h-7 overflow-hidden rounded-lg w-7 min-w-[28px] min-h-[28px]">
                                  <i className="fa fa-globe"></i>
                                </div>
                                <button className="flex flex-col text-left">
                                  <span>Ashley's JourneyTracker week 32-25 recap report is ready to view</span>
                                  <span className="text-gray-400 text-sm">1d</span>
                                </button>
                              </li>
                              <li className="flex gap-2 items-start hover:bg-gray-100 cursor-pointer p-4 rounded">
                                <div className="flex items-center justify-center text-xl aspect-square h-7 overflow-hidden rounded-lg w-7 min-w-[28px] min-h-[28px]">
                                  <i className="fa-light fa-bell-on"></i>
                                </div>
                                <button className="flex flex-col text-left">
                                  <span>Your student Paul Shippy, interacted with Lexi. Come check out the conversation!</span>
                                  <span className="text-gray-400 text-sm">1w</span>
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div id="navbar-app-switcher-container" className="app-switcher-container" tabIndex={0}>
                <i className="fa-solid fa-grid fa-xl"></i>
              </div>
            </div>

            <div className="sm-top-nav-controls">
              <div id="navbar-role-container" className="profile-container" tabIndex={0}>
                <div className="relative">
                  <a className="member-container flex flex-none items-center" style={{ textDecoration: 'none', color: 'inherit' }} href="https://central.strongmind.com/profiles/54955">
                    <div title="Ray Villaraza" className="aspect-square avatar-size bg-purple-700 overflow-hidden rounded-full flex items-center justify-center">
                      <div className="text-white avatar-font">RV</div>
                    </div>
                  </a>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full z-9 group" title="Online">
                    <div className="flex-1 flex-1 rounded-full bg-green-500" title="Online"></div>
                    <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap">
                      Online
                    </div>
                  </div>
                </div>

                <div className="profile-text">
                  <p className="profile-name">
                    Ray Villaraza
                  </p>
                  <p className="profile-role">
                    Employee
                    (Strong Mind)
                  </p>
                </div>

                <a className="nav-chevron">
                  <i className="fa-solid fa-chevron-down fa-xs"></i>
                </a>
              </div>
            </div>

            <div id="app-switcher-dropdown" className="app-dropdown-container slide-down border md:mt-3 md:mr-3 md:p-6 p-8">
              <div className="inner-dropdown-container">
                <div className="flex flex-col gap-6 flex-1 overflow-x-auto">
                  <div className="flex flex-col gap-3 flex-1">
                    <h4 className=" text-sm font-semibold">
                      AVAILABLE TO YOU
                    </h4>
                    <div className="flex flex-col md:flex-wrap gap-1 flex-1">
                      <a href="https://enrollment.strongmind.com" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://central.strongmind.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6Mzc5OCwicHVyIjoiYmxvYl9pZCJ9fQ==--40cf1242f403082c19ef5318629359c9a7a86c51/0%205.png" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Enrollment Dashboard</span>
                          </div>
                        </div>
                      </a>
                      <a href="https://course-builder.strongmind.com/" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://central.strongmind.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6Mzc5NywicHVyIjoiYmxvYl9pZCJ9fQ==--6dfdf644f6ffc93fc4dfa8e9e24cdaa7c2a977e1/0%202.png" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Course Builder</span>
                          </div>
                        </div>
                      </a>
                      <a href="https://central.strongmind.com" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://central.strongmind.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6Mzc5NiwicHVyIjoiYmxvYl9pZCJ9fQ==--3264989bd07d62d9b21122f6efe5c6aa0007b5bc/0.png" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Central</span>
                          </div>
                        </div>
                      </a>
                      <a href="https://tools.strongmind.com" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/logos/2025/sm-icon-gradient.svg" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Tools</span>
                          </div>
                        </div>
                      </a>
                      <a href="https://transcripts.strongmind.com" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/logos/2025/sm-icon-gradient.svg" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Transcripts</span>
                          </div>
                        </div>
                      </a>
                      <a href="https://journey-tracker.strongmind.com" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/logos/2025/sm-icon-gradient.svg" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Journey Tracker</span>
                          </div>
                        </div>
                      </a>
                      <a href="https://repository-dashboard.strongmind.com" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/logos/2025/sm-icon-gradient.svg" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Repository Dashboard</span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 flex-1">
                    <h4 className=" text-sm font-semibold">
                      3RD PARTY
                    </h4>
                    <div className="flex flex-col md:flex-wrap gap-1 flex-1">
                      <a target="_blank" href="https://us.holistics.io/home" className="flex items-center flex-1 gap-3 px-4 py-3 md:py-2 md:px-6 rounded transition-all hover:bg-neutral-800 cursor-pointer no-underline">
                        <div className="flex items-center gap-3 flex-1">
                          <img className="w-6 h-6" src="https://central.strongmind.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6Mzc5OSwicHVyIjoiYmxvYl9pZCJ9fQ==--67e803f8f4476bc2b3405b580e903122967dcd91/holistics.png" />
                          <div className="flex items-center font-semibold whitespace-nowrap flex-1 justify-between">
                            <span>Holistics</span>
                            <i className="fa-solid fa-arrow-up-right-from-square ml-2 md:ml-0 text-xs md:text-base"></i>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="close-button">
                  <div style={{ display: 'flex', flexDirection: 'column', rowGap: '1.5rem', cursor: 'pointer', padding: '1rem 0 1rem 1rem' }}>
                    <i style={{ textAlign: 'right' }} className="fal fa-xmark fa-xl"></i>
                    <div style={{ fontWeight: 600 }}>CLOSE</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="app-dropdown-container slide-down border md:mt-3 md:mr-3 md:p-6 p-8" id="role-switcher-dropdown">
              <div className="inner-dropdown-container">
                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex-1">
                    <button className="sm-btn sm-btn-outline sm-btn-small users-sign-in-button flex-1">
                      My Profile
                    </button>
                  </div>
                  <div className="flex-1">
                    <a className="sm-btn sm-btn-outline sm-btn-small users-sign-in-button flex-1" href="/profiles/54955#tab-settings">
                      <i className="fa-light fa-gear"></i> Settings
                    </a>
                  </div>

                  <div className="flex-1 overflow-y-auto max-h-[50vh]">
                    <button style={{ padding: '1rem' }} className="role-select-button flex-1">
                      <div className="flex flex-col gap-1 items-center">
                        <p className="text-lg font-semibold"></p>
                        <p className="text-lg">StrongMind</p>
                        <div className="profile-text">
                          <p className="profile-role text-sm font-semibold uppercase tracking-wide">
                            Employee
                          </p>
                        </div>
                      </div>
                    </button>
                    <button style={{ padding: '1rem' }} className="role-select-button flex-1">
                      <div className="flex flex-col gap-1 items-center">
                        <p className="text-lg font-semibold"></p>
                        <p className="text-lg">StrongMind</p>
                        <div className="profile-text">
                          <p className="profile-role text-sm font-semibold uppercase tracking-wide">
                            Student
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="flex-1">
                    <button className="sm-btn sm-btn-outline-dark sm-btn-small users-sign-out-button flex-1">
                      <i className="fa-solid fa-sign-out fa-xs"></i>
                      Logout
                    </button>
                  </div>
                </div>

                <div className="close-button">
                  <div style={{ display: 'flex', flexDirection: 'column', rowGap: '1.5rem', cursor: 'pointer', padding: '1rem 1rem 1rem 1rem' }}>
                    <i style={{ textAlign: 'right' }} className="fal fa-xmark fa-xl"></i>
                    <div style={{ fontWeight: 600 }}>CLOSE</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <main className="flex flex-1 flex-col lg:flex-row lg:overflow-auto">
          <div className="flex flex-col flex-1 lg:flex-row lg:overflow-y-hidden overflow-y-auto sidebar">
            <div className="min-w-[320px] max-w-[320px] flex flex-col flex-1 overflow-x-hidden transition-all duration-200 ease-in-out">
              <div id="sidebar-content" className="flex flex-col transition-all ease-in-out duration-200 flex-1">
                <div id="left_tray_content" className=" hidden lg:block flex-1 overflow-y-auto">

                  <div className="flex flex-col mt-2 mb-6 px-6">
                    <div className="flex items-center py-3 gap-5 px-6 transition duration-300 ease-in-out cursor-pointer dropdown-header">
                      <i className="fa-solid fa-chevron-up fa-sm transition duration-300 rotate-180"></i>
                      <h4 className=" uppercase text-sm font-semibold tracking-wider">MAIN MENU</h4>
                    </div>

                    <div className="flex flex-col gap-2" style={{ maxHeight: '90px', opacity: 1, overflow: 'hidden', pointerEvents: 'auto' }}>
                      <button title="Courses" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row">
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-books"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Courses</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Community" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row">
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-hands-heart"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Community</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <div className="hidden"></div>
                    </div>
                  </div>

                  <hr className="border-t-1 mx-6" />

                  <div className="flex flex-col mt-2 mb-6 px-6">
                    <div className="flex items-center py-3 gap-5 px-6 transition duration-300 ease-in-out cursor-pointer dropdown-header">
                      <i className="fa-solid fa-chevron-up fa-sm transition duration-300 rotate-180"></i>
                      <h4 className=" uppercase text-sm font-semibold tracking-wider">RESOURCE HUB</h4>
                    </div>

                    <div className="flex flex-col gap-2" style={{ maxHeight: '90px', opacity: 1, overflow: 'hidden', pointerEvents: 'auto' }}>
                      <button title="Lexi Tools" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-wand-magic-sparkles"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Lexi Tools</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Tech Support" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-headset"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Tech Support</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <div className="hidden"></div>
                    </div>
                  </div>

                  <hr className="border-t-1 mx-6" />

                  <div className="flex flex-col mt-2 mb-6 px-6">
                    <div className="flex items-center py-3 gap-5 px-6 transition duration-300 ease-in-out cursor-pointer dropdown-header">
                      <i className="fa-solid fa-chevron-up fa-sm transition duration-300 rotate-180"></i>
                      <h4 className=" uppercase text-sm font-semibold tracking-wider">Dashboards</h4>
                    </div>

                    <div className="flex flex-col gap-2" style={{ maxHeight: '138px', opacity: 1, overflow: 'hidden', pointerEvents: 'auto' }}>
                      <button title="StrongMind" className="-active flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-chart-line text-slate-500"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">StrongMind</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Teachers" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-apple-whole text-slate-500"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Teachers</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Students" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-graduation-cap text-slate-500"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Students</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <div className="hidden"></div>
                    </div>
                  </div>

                  <hr className="border-t-1 mx-6" />

                  <div className="flex flex-col mt-2 mb-6 px-6">
                    <div className="flex items-center py-3 gap-5 px-6 transition duration-300 ease-in-out cursor-pointer dropdown-header">
                      <i className="fa-solid fa-chevron-up fa-sm transition duration-300 rotate-180"></i>
                      <h4 className=" uppercase text-sm font-semibold tracking-wider">Classrooms</h4>
                    </div>

                    <div className="flex flex-col gap-2" style={{ maxHeight: '274px', opacity: 1, overflow: 'hidden', pointerEvents: 'auto' }}>
                      <button title="APM 1: User Stories" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">APM 1: User Stories</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Appreciation and Perfection Game (April 23)" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Appreciation and Perfection Game (April 23)</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Collaboration Across Team Boundaries 1" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Collaboration Across Team Boundaries 1</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Collaboration Across Team Boundaries 2" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Collaboration Across Team Boundaries 2</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Eng 8 Student-Facing Content Example" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Eng 8 Student-Facing Content Example</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <div className="hidden">
                        <button title="English 9" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">English 9</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>


                        <button title="English 9 (1 of 2) Cohort Example Course" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">English 9 (1 of 2) Cohort Example Course</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>



                        <button title="Goal Setting and Identity-Based Habits (23-May)" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Goal Setting and Identity-Based Habits (23-May)</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>


                        <button title="Incident Response" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Incident Response</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>


                        <button title="Internal Community" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Internal Community</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>


                        <button title="Introduction to the Core Protocols (22-October)" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Introduction to the Core Protocols (22-October)</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>


                        <button title="Making Effective Decisions (23-April)" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Making Effective Decisions (23-April)</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="Open API and Generating Clients" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Open API and Generating Clients</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="Performance Coaching" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Performance Coaching</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="Product Consistency (23-April)" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Product Consistency (23-April)</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="QM Math 1, Semester 1" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">QM Math 1, Semester 1</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="QM Social Studies 7 Hybrid, Semester 1" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">QM Social Studies 7 Hybrid, Semester 1</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="QM-English 1 (1 of 2) 2023 Update" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">QM-English 1 (1 of 2) 2023 Update</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="Unit Test to Spec Testing" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Unit Test to Spec Testing</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>

                        <button title="User Flows and Story Mapping (22-November)" className="flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                          <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                            <i className="fa-light font-semibold fa-lg fa-shapes"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">User Flows and Story Mapping (22-November)</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </button>
                      </div>

                      <button className="sm-btn sm-btn-no-outline sm-btn-medium items-center justify-center">
                        <span className="-muted uppercase font-semibold text-xs tracking-wide">View More</span>
                      </button>
                    </div>
                  </div>

                  <hr className="border-t-1 mx-6" />

                  <div className="flex flex-col mt-2 mb-6 px-6">
                    <div className="flex items-center py-3 gap-5 px-6 transition duration-300 ease-in-out cursor-pointer dropdown-header">
                      <i className="fa-solid fa-chevron-up fa-sm transition duration-300 rotate-180"></i>
                      <h4 className=" uppercase text-sm font-semibold tracking-wider">Shortcut Corner</h4>
                    </div>

                    <div className="flex flex-col gap-2" style={{ maxHeight: '143px', opacity: 1, overflow: 'hidden', pointerEvents: 'auto' }}>
                      <button title="Canvas" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-link"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Canvas</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <button title="Chipotle" className="flex items-center gap-4 px-4 py-1.5 rounded-lg cursor-pointer transition flex-1 left-nav-row" >
                        <div className="flex items-center justify-center text-xl aspect-square h-9 overflow-hidden rounded-lg w-9 min-w-[32px] min-h-[32px] left-nav-icon-container">
                          <i className="fa-light fa-link"></i>
                        </div>

                        <div className="flex-grow">
                          <div>
                            <p className="font-semibold text-left break-all line-clamp-1">Chipotle</p>
                            <p className="text-left text-sm break-all line-clamp-1"></p>
                          </div>
                        </div>
                      </button>

                      <div className="hidden"></div>

                      <a className="sm-btn rounded-lg border mt-2 no-underline hover:no-underline" href="/orgs/148/essential_links">
                        <i className="fa-light fa-plus mr-1"></i>
                        <span>Add Shortcut</span>
                      </a>
                    </div>
                  </div>

                  <hr className="border-t-1 mx-6" />
                </div>
              </div>
            </div>

            <div id="center_tray_content" className="flex flex-col gap-10 px-4 sm:px-10 py-6 lg:flex-1 overflow-auto transition-all ease-in-out duration-200 bg-neutral-100">
              <div className="flex flex-col flex-1">
                <div className="flex flex-col flex-1 gap-4">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-col">
                        <h2>Good Morning, Ray!</h2>
                      </div>
                    </div>

                    <div className="flex flex-col rounded-3xl mt-4">
                      <div>
                        <div className="relative group sm-carousel-mobile mb-4">
                          <button type="button" className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-24 opacity-0 group-hover:opacity-100 transition-all duration-200 disabled:cursor-not-allowed">
                            <div className="bg-black/40 hover:bg-black/50 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-200">
                              <i className="fas fa-chevron-left text-white text-xl"></i>
                            </div>
                          </button>

                          <div className="overflow-x-hidden scroll-smooth">
                            <div className="flex gap-6 pl-3">
                              <div className="flex-none w-[100%] py-4">
                                <div>
                                  <div className="flex-1 flex flex-col bg-neutral-200/55 px-10 py-8 rounded-3xl announcement-card" style={{ height: '107px' }}>
                                    <h2 className="mb-2 font-semibold">Welcome Teachers!</h2>
                                    <div className="flex-1">
                                      <div>Hope everyone is ready for the new school year!</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-none w-[100%] py-4">
                                <div>
                                  <div className="flex-1 flex flex-col bg-neutral-200/55 px-10 py-8 rounded-3xl announcement-card" style={{ height: '107px' }}>
                                    <h2 className="mb-2 font-semibold">Welcome to Jamesons Training of SMC!</h2>
                                    <div className="flex-1">
                                      <div>Hope everyone enjoys and feedback is greatly appreciated!</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <button type="button" className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-24 opacity-0 group-hover:opacity-100 transition-all duration-200 disabled:cursor-not-allowed" disabled>
                            <div className="bg-black/40 hover:bg-black/50 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-200">
                              <i className="fas fa-chevron-right text-white text-xl"></i>
                            </div>
                          </button>

                          <div className="sm-carousel-page-container py-3">
                            <div className="sm-carousel-page" data-page="0"></div>
                            <div className="sm-carousel-page active" data-page="1"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-8">
                    <div className="admin_snapshot_container">
                      <div className="mb-4">
                        <p className="text-neutral-400 uppercase">Snapshot</p>
                        <hr />
                      </div>

                      <div className="snapshot-contents">
                        <div className="snapshot-filters">
                          <div className="flex flex-col gap-4 pl-2 pb-4">
                            <h2>Overview of Your Courses</h2>
                            <div className="flex justify-between">
                              <div>
                                <div>
                                  <h3>Viewing Selected Courses (91)</h3>
                                  <div className="font-semibold text-sm text-gray-400">Product Consistency (23-April), Visual Communication, Professional Community, Appreciation and Perfection Game (April 23) + 87</div>
                                </div>
                              </div>
                              <div className="">
                                <div className="relative">
                                  <div className="sm-context-menu flex-1">
                                    <button id="id_section_filter_button" className="sm-btn sm-btn-outline w-32 flex-1 mb-2 self-start">
                                      <i className="fa-light fa-filter-list"></i>
                                      <div className="hidden md:block">Filter</div>
                                    </button>

                                    <div className="sm-context-menu-overlay sm-context-menu-overlay-collapsed flex-1 min-w-[10rem] !p-3">
                                      <div className="flex flex-row gap-4">
                                        <div className="column-1 flex flex-col gap-6 p-4">
                                          <div>
                                            <div className="flex-1 flex gap-3">
                                              <div className="flex flex-grow">
                                                <div className="sm-input-container icon-left flex-1">
                                                  <input autoComplete="off" name="query" placeholder="Search Classes" type="text" id="uniqueIdentifier" />
                                                  <i className="fa-light fa-search"></i>
                                                </div>
                                              </div>

                                            </div>
                                            <div>
                                              <div className="flex items-center gap-1">
                                                <input type="checkbox" id="search_all_sections" checked />
                                                <label htmlFor="search_all_sections">
                                                  <h4>Classes (91)</h4>
                                                </label>
                                              </div>
                                              <div className="flex flex-col mt-2 gap-2">
                                                <div>
                                                  <div className="max-h-[40vh] overflow-y-auto scrollbar-always-visible">
                                                    <div className="flex items-start m-2 gap-2">
                                                      <input name="dummy_section_ids[]" type="checkbox" id="filter_section_1302" value="1302" checked />
                                                      <label htmlFor="dummy_section_ids[]" className="flex content-center flex-wrap">
                                                        <div className="flex flex-col gap-1">
                                                          <div className="leading-none">Product Consistency (23-April)</div>
                                                          <div className="text-sm text-neutral-500 flex-1 mb-.5"></div>
                                                        </div>
                                                      </label>
                                                    </div>
                                                    {/* Additional course items would go here */}
                                                  </div>
                                                  <div className="mt-2">
                                                    <input name="commit" value="Apply" className="sm-btn sm-btn-primary flex-1 h-12" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="grade-distribution sm-card mb-4 flex-col">
                              <div className="grade-distribution-header flex flex-row justify-between items-center">
                                <h2>Grade Distribution of Active Enrollments (785)</h2>
                                <div className="sm-input-btn-container">
                                  <label htmlFor="showEngagedStudents" className="text-gray-500"><h4>ALL</h4></label>
                                  <input className="toggle-switch" id="showEngagedStudents" name="showEngagedStudents" type="checkbox" />
                                  <label htmlFor="showEngagedStudents" className="text-gray-500"><h4>ENGAGED</h4></label>
                                  <div className="sm-tooltip-container">
                                    <i className="fa-light text-gray-400 fa-circle-info sm-tooltip-hover-target text-sm"></i>
                                    <div className="sm-tooltip sm-tooltip-left tooltip-dark flex-col gap-1">
                                      <p><b>All</b><br />Includes active enrollments with 0% course progress</p>
                                      <p><b>Engaged</b><br />Excludes active enrollments with 0% course progress</p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="grade-distribution-content flex flex-col md:flex-row gap-5">
                                <div className="grade-distribution-chart md:w-4/6">
                                  <div id="snapshot-chart" style={{ height: '300px', width: '100%', textAlign: 'center', color: 'rgb(153, 153, 153)', lineHeight: '300px', fontSize: '14px' }}>
                                    {/* Chart placeholder - actual chart would be rendered here */}
                                    <div>Grade Distribution Chart</div>
                                  </div>
                                </div>

                                <div className="pass-fail-column flex md:flex-col justify-center md:w-2/6 md:gap-4 gap-10">
                                  <div className="p-4 hover:bg-neutral-100 hover:cursor-pointer">
                                    <h3>Passing ( ≥ 60%)</h3>
                                    <span>220 (28.03%)</span>
                                  </div>
                                  <div className="p-4 hover:bg-neutral-100 hover:cursor-pointer">
                                    <h3>Not Passing ( &lt; 60%)</h3>
                                    <span>565 (71.97%)</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="snapshot-cards flex gap-4 flex-col sm:flex-row">
                              <div className="sm-card flex-1 sm:w-1/2 relative flex items-center">
                                <div className="flex flex-col gap-8">
                                  <div className="flex flex-row">
                                    <h2 className="mr-2">Average Score</h2>
                                  </div>
                                  <div className="flex flex-col gap-2 items-center">
                                    <h1>28.19%</h1>
                                    <div className="font-bold uppercase text-sm text-gray-400">
                                      Median Score: 0.00%
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="sm-card flex-1 sm:w-1/2 relative flex items-center">
                                <div><h2>Average Course Progress</h2></div>
                                <div className="w-24 h-24 relative flex items-center justify-center">
                                  <svg className="transform -rotate-90" width="128" height="128" viewBox="0 0 128 128">
                                    <circle cx="64" cy="64" r="60" stroke="#eee" strokeWidth="8" fill="none"></circle>
                                    <circle cx="64" cy="64" r="60" stroke="#F3B51B" strokeWidth="8" strokeLinecap="round" fill="none" strokeDasharray="376.8" strokeDashoffset="368.24664" style={{ transition: 'stroke-dashoffset 0.6s ease 0s, stroke 0.6s ease' }}></circle>
                                  </svg>
                                  <span className="absolute text-xl font-semibold">2.3%</span>
                                </div>
                              </div>
                            </div>

                            <div className="p-2 text-sm text-gray-400 justify-self-end">Last Updated: 08/12/25 - 11:18 PM</div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-4">
                          <div>
                            <p className="text-neutral-400 uppercase">Analytics</p>
                            <hr />
                          </div>

                          <div className="flex">
                            <div>
                              <div>
                                <select name="date_range" id="dashboard_date_range_select">
                                  <option value="this_week" selected>This Week</option>
                                  <option value="last_week">Last Week</option>
                                  <option value="30_days">Last 30 days</option>
                                </select>
                              </div>

                            </div>

                            <div className="flex flex-col gap-6">
                              <section className="sm-card">
                                <div className="relative text-[color:var(--error-color)]">
                                  <div id="activity_line_chart" style={{ height: '300px', width: '100%', textAlign: 'center', color: '#999', lineHeight: '300px', fontSize: '14px' }}>
                                    {/* Activity Chart placeholder */}
                                    <div>Activity Chart</div>
                                  </div>
                                  <div className="flex flex-row space-x-1 absolute top-1">
                                    <i className="fa-solid fa-arrow-down"></i>
                                    <p className="text-[color:var(--error-color)]">-54.45 %</p>
                                  </div>
                                </div>
                              </section>

                              <section>
                                <div>
                                  <div className="flex justify-between mb-4 items-center">
                                    <h2>Special Programs</h2>
                                    <p className="text-gray-600">0 / 12 Students</p>
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-10">
                                      <p className="text-neutral-500">No special programs available.</p>
                                    </div>
                                  </div>
                                </div>
                              </section>

                              <section>
                                <div>
                                  <h2 className="mb-4">Sync Sessions</h2>
                                  <div className="grid grid-cols-3 gap-4">
                                    <div>
                                      <a className="flex flex-1 no-underline focus:no-underline" href="/dashboard/metrics/scheduled_sessions">
                                        <div className="metric-box active flex flex-1 items-center justify-between bg-white rounded-lg border p-4 border-slate-300">
                                          <div className="text-sm text-gray-600">Sessions Scheduled</div>
                                          <div className="font-medium text-gray-800">4</div>
                                        </div>
                                      </a>
                                    </div>

                                    <div>
                                      <a className="flex flex-1 no-underline focus:no-underline" href="/dashboard/metrics/accepted_sessions">
                                        <div className="metric-box flex flex-1 items-center justify-between bg-white rounded-lg border p-4 border-slate-300">
                                          <div className="text-sm text-gray-600">Accepted / Invited</div>
                                          <div className="font-medium text-gray-800">1 / 6</div>
                                        </div>
                                      </a>
                                    </div>

                                    <div>
                                      <a className="flex flex-1 no-underline focus:no-underline" href="/dashboard/metrics/attended_sessions">
                                        <div className="metric-box flex flex-1 items-center justify-between bg-white rounded-lg border p-4 border-slate-300">
                                          <div className="text-sm text-gray-600">Attended</div>
                                          <div className="font-medium text-gray-800">0</div>
                                        </div>
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </section>

                              <h2 className="mb-4">Community</h2>
                              <div className="sm-card mb-4">
                                <div id="community_engagement_chart" style={{ height: '300px', width: '100%', textAlign: 'center', color: '#999', lineHeight: '300px', fontSize: '14px' }}>
                                  {/* Community Chart placeholder */}
                                  <div>Community Engagement Chart</div>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-center justify-between bg-white rounded-lg p-4 border border-slate-300">
                                  <span className="text-sm text-gray-600">Academic Communities</span>
                                  <span className="font-medium">1526</span>
                                </div>
                                <div className="flex items-center justify-between bg-white rounded-lg p-4 border border-slate-300">
                                  <span className="text-sm text-gray-600">Non-Academic Communities</span>
                                  <span className="font-medium">25</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 hidden lg:flex">
                      <hr />
                      <div className="flex justify-center">
                        <small>Powered by StrongMind</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="right_tray_content" className="min-w-[320px] max-w-[320px] shrink-0 flex flex-col gap-10 p-6 pb-16 overflow-auto bg-neutral-100">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-y-4" id="right_tray">
                  <div className="flex flex-col items-center">
                    <h2 className="font-semibold tracking-wide text-blue-950">Events</h2>
                    <div className="text-center text-gray-500 flex items-center gap-3">
                      <h3>Wednesday, August 13</h3>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center text-center p-6">
                    <img src="https://cdn.strongmind.com/backpack-ui/latest/assets/images/homeschool_styling_assets/illustrations/calendar.svg" className="w-20 h-20 mb-2" alt="Event icon" />
                    <div className="flex flex-col gap-1 text-gray-600">
                      <h4 className="text-sm">Today's wide open!</h4>
                      <p className="text-sm opacity-85">Add events that inspire learning, create structure, or spark joy in your day.</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div>
                      <button className="flex-1 sm-btn sm-btn-outline">
                        <i className="fa-light fa-plus"></i>
                        Add Event
                      </button>
                    </div>
                  </div>

                  <div>
                    <button className="sm-btn sm-btn-link flex-1 mb-6">
                      View All Events
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:hidden">
                <hr />
                <div className="flex justify-center">
                  <small>Powered by StrongMind</small>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App